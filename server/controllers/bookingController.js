const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const Sport = require("../models/Sport");
const Package = require("../models/Package");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Create new booking (User)
// @route   POST /api/bookings
// @access  Private
exports.createBooking = asyncHandler(async (req, res) => {
  const { sportId, packageId, slotId, playersCount, notes } = req.body;

  if (!sportId || !packageId || !slotId) {
    return res.status(400).json({ success: false, message: "Please provide sport, package, and slot details" });
  }

  // RACE CONDITION CHECK: Atomically check if slot is free and set isBooked to true
  const slot = await Slot.findOneAndUpdate(
    { _id: slotId, isBooked: false, isBlocked: false },
    { isBooked: true },
    { new: true }
  );

  if (!slot) {
    return res.status(400).json({
      success: false,
      message: "Sorry, this time slot has just been booked by another user or is unavailable. Please select another slot.",
    });
  }

  const pkg = await Package.findById(packageId);
  if (!pkg) {
    // Rollback slot status
    await Slot.findByIdAndUpdate(slotId, { isBooked: false });
    return res.status(404).json({ success: false, message: "Package not found" });
  }

  try {
    const booking = await Booking.create({
      user: req.user.id,
      sport: sportId,
      package: packageId,
      slot: slotId,
      totalPrice: pkg.price,
      playersCount: playersCount || 1,
      notes: notes || "",
      status: "confirmed",
      paymentStatus: "unpaid",
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("sport", "name slug")
      .populate("package", "name price features")
      .populate("slot", "date startTime endTime")
      .populate("user", "name email phone");

    res.status(201).json({
      success: true,
      message: "Booking confirmed successfully! Payment to be made at venue.",
      data: populatedBooking,
    });
  } catch (error) {
    // Rollback slot if booking creation fails
    await Slot.findByIdAndUpdate(slotId, { isBooked: false });
    throw error;
  }
});

// @desc    Get user's own bookings
// @route   GET /api/bookings/my
// @access  Private
exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id })
    .populate("sport", "name slug icon")
    .populate("package", "name price")
    .populate("slot", "date startTime endTime")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: bookings.length, data: bookings });
});

// @desc    Cancel user's own booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }

  if (booking.user.toString() !== req.user.id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ success: false, message: "Not authorized to cancel this booking" });
  }

  if (booking.status === "cancelled") {
    return res.status(400).json({ success: false, message: "Booking is already cancelled" });
  }

  booking.status = "cancelled";
  await booking.save();

  // Release the slot
  if (booking.slot) {
    await Slot.findByIdAndUpdate(booking.slot, { isBooked: false });
  }

  res.status(200).json({
    success: true,
    message: "Booking cancelled successfully and slot released",
    data: booking,
  });
});

// ADMIN CONTROLLERS

// @desc    Get all bookings (Admin) with filters
// @route   GET /api/admin/bookings
// @access  Private (Admin)
exports.getAllBookingsAdmin = asyncHandler(async (req, res) => {
  const { sport, status, date } = req.query;
  let filter = {};

  if (sport) {
    const s = await Sport.findOne({ slug: sport });
    if (s) filter.sport = s._id;
  }
  if (status) {
    filter.status = status;
  }

  let bookings = await Booking.find(filter)
    .populate("user", "name email phone")
    .populate("sport", "name slug")
    .populate("package", "name price")
    .populate("slot", "date startTime endTime")
    .sort({ createdAt: -1 });

  if (date) {
    bookings = bookings.filter((b) => b.slot && b.slot.date === date);
  }

  res.status(200).json({ success: true, count: bookings.length, data: bookings });
});

// @desc    Update booking status (Admin)
// @route   PUT /api/admin/bookings/:id/status
// @access  Private (Admin)
exports.updateBookingStatusAdmin = asyncHandler(async (req, res) => {
  const { status, paymentStatus } = req.body;
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }

  if (status) {
    if (status === "cancelled" && booking.status !== "cancelled") {
      // Release slot if cancelled by admin
      await Slot.findByIdAndUpdate(booking.slot, { isBooked: false });
    } else if (booking.status === "cancelled" && status !== "cancelled") {
      // Re-book slot if changed from cancelled to active
      await Slot.findByIdAndUpdate(booking.slot, { isBooked: true });
    }
    booking.status = status;
  }

  if (paymentStatus) {
    booking.paymentStatus = paymentStatus;
  }

  await booking.save();

  res.status(200).json({
    success: true,
    message: "Booking updated successfully",
    data: booking,
  });
});

// @desc    Create manual booking for walk-in/phone customer (Admin)
// @route   POST /api/admin/bookings/manual
// @access  Private (Admin)
exports.createManualBookingAdmin = asyncHandler(async (req, res) => {
  const { customerName, customerPhone, customerEmail, sportId, packageId, slotId, paymentStatus } = req.body;

  if (!customerName || !customerPhone || !sportId || !packageId || !slotId) {
    return res.status(400).json({ success: false, message: "Customer and booking details are required" });
  }

  // Find or create walk-in customer account
  let user = await User.findOne({ phone: customerPhone });
  if (!user) {
    const dummyEmail = customerEmail || `walkin-${Date.now()}@thecreasearena.pk`;
    user = await User.create({
      name: customerName,
      email: dummyEmail,
      phone: customerPhone,
      passwordHash: "walkin_account_no_pass",
      isVerified: true,
    });
  }

  const slot = await Slot.findOneAndUpdate(
    { _id: slotId, isBooked: false, isBlocked: false },
    { isBooked: true },
    { new: true }
  );

  if (!slot) {
    return res.status(400).json({ success: false, message: "Slot is not available" });
  }

  const pkg = await Package.findById(packageId);
  if (!pkg) {
    await Slot.findByIdAndUpdate(slotId, { isBooked: false });
    return res.status(404).json({ success: false, message: "Package not found" });
  }

  const booking = await Booking.create({
    user: user._id,
    sport: sportId,
    package: packageId,
    slot: slotId,
    totalPrice: pkg.price,
    status: "confirmed",
    paymentStatus: paymentStatus || "unpaid",
    notes: "Manual Walk-in / Phone Booking",
  });

  res.status(201).json({
    success: true,
    message: "Manual booking created successfully",
    data: booking,
  });
});
