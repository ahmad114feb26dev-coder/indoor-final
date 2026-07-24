const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");
const sendEmail = require("../utils/sendEmail");
const { generateOtp, verifyOtpHash } = require("../utils/generateOtp");
const {
  generateAccessToken,
  generateRefreshToken,
  sendRefreshTokenCookie,
} = require("../utils/tokenUtils");
const constants = require("../config/constants");

// @desc    Register new user & send OTP
// @route   POST /api/auth/register
// @access  Public
exports.register = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !password || !phone) {
    return res.status(400).json({ success: false, message: "Please provide all required fields" });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    if (existingUser.isVerified) {
      return res.status(400).json({ success: false, message: "Email is already registered. Please login." });
    }
    // Update existing unverified user with new OTP
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");
    existingUser.passwordHash = await bcrypt.hash(password, saltRounds);
    existingUser.name = name;
    existingUser.phone = phone;

    const { otp, hashedOtp, expiresAt } = generateOtp();
    existingUser.otpCode = hashedOtp;
    existingUser.otpExpiresAt = expiresAt;
    await existingUser.save();

    await sendEmail({
      email,
      subject: `Verify Your Account - ${constants.FACILITY_NAME}`,
      text: `Your OTP verification code for ${constants.FACILITY_NAME} is: ${otp}. It will expire in 10 minutes.`,
      otp,
    });

    return res.status(200).json({
      success: true,
      message: "Registration initiated. Verification OTP sent to email.",
      email,
    });
  }

  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");
  const passwordHash = await bcrypt.hash(password, saltRounds);
  const { otp, hashedOtp, expiresAt } = generateOtp();

  const newUser = await User.create({
    name,
    email,
    phone,
    passwordHash,
    isVerified: false,
    otpCode: hashedOtp,
    otpExpiresAt: expiresAt,
  });

  await sendEmail({
    email,
    subject: `Verify Your Account - ${constants.FACILITY_NAME}`,
    text: `Your OTP verification code for ${constants.FACILITY_NAME} is: ${otp}. It will expire in 10 minutes.`,
    otp,
  });

  res.status(201).json({
    success: true,
    message: "Registration successful. Please enter the OTP sent to your email.",
    email: newUser.email,
  });
});

// @desc    Verify OTP code & activate user session
// @route   POST /api/auth/verify-otp
// @access  Public
exports.verifyOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ success: false, message: "Please provide email and OTP code" });
  }

  const user = await User.findOne({ email }).select("+otpCode +otpExpiresAt");
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  if (user.isVerified) {
    return res.status(400).json({ success: false, message: "User is already verified. Please login." });
  }

  if (!user.otpExpiresAt || new Date() > user.otpExpiresAt) {
    return res.status(400).json({ success: false, message: "OTP has expired. Please request a new one." });
  }

  const isValid = verifyOtpHash(otp, user.otpCode);
  if (!isValid) {
    return res.status(400).json({ success: false, message: "Invalid OTP code" });
  }

  user.isVerified = true;
  user.otpCode = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  sendRefreshTokenCookie(res, refreshToken);

  res.status(200).json({
    success: true,
    message: "Email verified successfully!",
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
  });
});

// @desc    Resend OTP code
// @route   POST /api/auth/resend-otp
// @access  Public
exports.resendOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  if (user.isVerified) {
    return res.status(400).json({ success: false, message: "Account already verified" });
  }

  const { otp, hashedOtp, expiresAt } = generateOtp();
  user.otpCode = hashedOtp;
  user.otpExpiresAt = expiresAt;
  await user.save();

  await sendEmail({
    email,
    subject: `New OTP Code - ${constants.FACILITY_NAME}`,
    text: `Your new OTP code for ${constants.FACILITY_NAME} is: ${otp}. Valid for 10 minutes.`,
    otp,
  });

  res.status(200).json({
    success: true,
    message: "New OTP code sent to your email.",
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Please provide email and password" });
  }

  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  if (!user.isActive) {
    return res.status(403).json({ success: false, message: "Account disabled by administrator" });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  if (!user.isVerified) {
    // Re-trigger OTP if trying to login unverified
    const { otp, hashedOtp, expiresAt } = generateOtp();
    user.otpCode = hashedOtp;
    user.otpExpiresAt = expiresAt;
    await user.save();

    await sendEmail({
      email,
      subject: `Verify Your Account - ${constants.FACILITY_NAME}`,
      text: `Your OTP verification code is: ${otp}`,
      otp,
    });

    return res.status(403).json({
      success: false,
      message: "Account not verified. A fresh OTP has been sent to your email.",
      requiresVerification: true,
      email: user.email,
    });
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  sendRefreshTokenCookie(res, refreshToken);

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
  });
});

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public (via HttpOnly Cookie)
exports.refreshToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ success: false, message: "Refresh token missing" });
  }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || "refresh_secret_key_antigravity_456"
    );

    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: "Invalid user session" });
    }

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);
    sendRefreshTokenCookie(res, newRefreshToken);

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired refresh token" });
  }
});

// @desc    Logout user & clear cookie
// @route   POST /api/auth/logout
// @access  Public
exports.logout = asyncHandler(async (req, res) => {
  res.cookie("refreshToken", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ success: true, message: "Logged out successfully" });
});

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      createdAt: user.createdAt,
    },
  });
});

// @desc    Update current user profile
// @route   PUT /api/auth/me
// @access  Private
exports.updateMe = asyncHandler(async (req, res) => {
  const { name, phone, password } = req.body;
  const user = await User.findById(req.user.id).select("+passwordHash");

  if (name) user.name = name;
  if (phone) user.phone = phone;

  if (password) {
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");
    user.passwordHash = await bcrypt.hash(password, saltRounds);
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
  });
});
