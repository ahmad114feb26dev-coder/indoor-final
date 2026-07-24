const User = require("../models/User");
const Booking = require("../models/Booking");
const ContactQuery = require("../models/ContactQuery");

// @route   GET /api/admin/dashboard-stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalBookings = await Booking.countDocuments();
    const pendingQueries = await ContactQuery.countDocuments({ status: "new" });

    // Calculate Total Revenue (Sirf confirmed/completed bookings ka)
    const revenueData = await Booking.aggregate([
      { $match: { status: { $in: ["confirmed", "completed"] } } },
      { $group: { _id: null, totalRevenue: { $sum: "$price" } } }
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalBookings,
        pendingQueries,
        totalRevenue
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = { getDashboardStats };