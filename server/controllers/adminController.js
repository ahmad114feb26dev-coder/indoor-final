const Booking = require("../models/Booking");
const User = require("../models/User");
const ContactMessage = require("../models/ContactMessage");
const Sport = require("../models/Sport");
const Slot = require("../models/Slot");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Get Admin Dashboard Stats & Breakdown
// @route   GET /api/admin/dashboard/stats
// @access  Private (Admin)
exports.getDashboardStats = asyncHandler(async (req, res) => {
  const todayStr = new Date().toISOString().split("T")[0];

  // Start of current week (7 days ago)
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  // Total bookings today
  const todaySlots = await Slot.find({ date: todayStr, isBooked: true }).select("_id");
  const todaySlotIds = todaySlots.map((s) => s._id);
  const bookingsToday = await Booking.countDocuments({ slot: { $in: todaySlotIds }, status: { $ne: "cancelled" } });

  // Bookings this week & Revenue estimate
  const bookingsThisWeek = await Booking.find({
    createdAt: { $gte: oneWeekAgo },
    status: { $ne: "cancelled" },
  });
  const revenueThisWeek = bookingsThisWeek.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);

  // Total & New Users this week
  const totalUsers = await User.countDocuments({ role: "user" });
  const newUsersThisWeek = await User.countDocuments({
    role: "user",
    createdAt: { $gte: oneWeekAgo },
  });

  // Unread Contact Messages
  const unreadMessagesCount = await ContactMessage.countDocuments({ isRead: false });

  // Sport-wise booking breakdown
  const sports = await Sport.find({}).select("name slug");
  const sportBreakdown = await Promise.all(
    sports.map(async (sport) => {
      const count = await Booking.countDocuments({ sport: sport._id, status: { $ne: "cancelled" } });
      return {
        name: sport.name,
        slug: sport.slug,
        bookingCount: count,
      };
    })
  );

  // Recent 5 Bookings
  const recentBookings = await Booking.find({})
    .populate("user", "name email phone")
    .populate("sport", "name slug")
    .populate("slot", "date startTime endTime")
    .sort({ createdAt: -1 })
    .limit(5);

  res.status(200).json({
    success: true,
    data: {
      bookingsToday,
      bookingsThisWeekCount: bookingsThisWeek.length,
      revenueThisWeek,
      totalUsers,
      newUsersThisWeek,
      unreadMessagesCount,
      sportBreakdown,
      recentBookings,
    },
  });
});

// Admin User Management
exports.getAllUsersAdmin = asyncHandler(async (req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: users.length, data: users });
});

exports.toggleUserActiveStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  if (user.role === "admin") {
    return res.status(400).json({ success: false, message: "Cannot deactivate an administrator account" });
  }

  user.isActive = !user.isActive;
  await user.save();

  res.status(200).json({
    success: true,
    message: `User is now ${user.isActive ? "active" : "deactivated"}`,
    data: user,
  });
});
