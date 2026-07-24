const crypto = require("crypto");

const generateOtp = () => {
  // Generate 6 digit numeric code
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  // Hash OTP for secure storage in DB
  const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");
  // Set expiration to 10 minutes from now
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  return { otp, hashedOtp, expiresAt };
};

const verifyOtpHash = (inputOtp, storedHashedOtp) => {
  const hash = crypto.createHash("sha256").update(inputOtp).digest("hex");
  return hash === storedHashedOtp;
};

module.exports = { generateOtp, verifyOtpHash };
