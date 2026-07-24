const Booking = require("../models/Booking");

// Converts "HH:mm" to minutes since midnight for easy overlap math
const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// Returns true if two [start, end) ranges overlap
const rangesOverlap = (startA, endA, startB, endB) => startA < endB && startB < endA;

// @route  POST /api/bookings
// @access Private
const createBooking = async (req, res) => {
  try {
    const { lane, sport, date, startTime, duration, players, package: packageId, price, specialNotes } = req.body;

    const newStart = toMinutes(startTime);
    const newEnd = newStart + Number(duration) * 60;

    // Fetch existing (non-cancelled) bookings for the same lane & date
    const existingBookings = await Booking.find({
      lane,
      date,
      status: { $ne: "cancelled" },
    });

    const hasConflict = existingBookings.some((b) => {
      const existingStart = toMinutes(b.startTime);
      const existingEnd = existingStart + b.duration * 60;
      return rangesOverlap(newStart, newEnd, existingStart, existingEnd);
    });

    if (hasConflict) {
      return res.status(409).json({
        success: false,
        message: `Lane "${lane}" is already booked for an overlapping time slot on ${date}. Please choose a different time or lane.`,
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      lane,
      sport,
      date,
      startTime,
      duration,
      players,
      package: packageId || undefined,
      price,
      specialNotes,
      status: "pending",
    });

    const populatedBooking = await booking.populate("package", "name price badge");

    res.status(201).json({ success: true, booking: populatedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while creating booking", error: error.message });
  }
};

// @route  GET /api/bookings/my
// @access Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("package", "name price badge")
      .sort({ date: -1, startTime: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while fetching bookings", error: error.message });
  }
};

// @route  GET /api/bookings
// @access Private/Admin
const getAllBookings = async (req, res) => {
  try {
    const { status, date, lane } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;
    if (lane) filter.lane = lane;

    const bookings = await Booking.find(filter)
      .populate("user", "name email phone")
      .populate("package", "name price badge")
      .sort({ date: -1, startTime: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while fetching bookings", error: error.message });
  }
};

// @route  PATCH /api/bookings/:id/status
// @access Private/Admin
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "confirmed", "cancelled", "completed"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate(
      "user",
      "name email"
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while updating booking", error: error.message });
  }
};

// @route  DELETE /api/bookings/:id
// @access Private (owner) or Admin
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    const isOwner = booking.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized to cancel this booking" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({ success: true, message: "Booking cancelled", booking });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while cancelling booking", error: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
};
