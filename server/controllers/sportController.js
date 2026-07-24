const Sport = require("../models/Sport");
const Package = require("../models/Package");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Get all active sports
// @route   GET /api/sports
// @access  Public
exports.getSports = asyncHandler(async (req, res) => {
  const sports = await Sport.find({ isActive: true }).sort({ createdAt: 1 });
  res.status(200).json({ success: true, count: sports.length, data: sports });
});

// @desc    Get sport by slug
// @route   GET /api/sports/:slug
// @access  Public
exports.getSportBySlug = asyncHandler(async (req, res) => {
  const sport = await Sport.findOne({ slug: req.params.slug, isActive: true });
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport module not found" });
  }

  const packages = await Package.find({ sport: sport._id }).sort({ displayOrder: 1 });

  res.status(200).json({
    success: true,
    data: {
      ...sport.toObject(),
      packages,
    },
  });
});

// Admin Controllers
exports.getAllSportsAdmin = asyncHandler(async (req, res) => {
  const sports = await Sport.find({}).sort({ createdAt: 1 });
  res.status(200).json({ success: true, count: sports.length, data: sports });
});

exports.createSport = asyncHandler(async (req, res) => {
  const { name, slug, description, coverImage, icon, slotDurationMinutes, operatingHours } = req.body;
  const sport = await Sport.create({
    name,
    slug: slug || name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, ""),
    description,
    coverImage,
    icon,
    slotDurationMinutes,
    operatingHours,
  });
  res.status(201).json({ success: true, data: sport });
});

exports.updateSport = asyncHandler(async (req, res) => {
  const sport = await Sport.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport not found" });
  }
  res.status(200).json({ success: true, data: sport });
});

exports.deleteSport = asyncHandler(async (req, res) => {
  const sport = await Sport.findByIdAndDelete(req.params.id);
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport not found" });
  }
  res.status(200).json({ success: true, message: "Sport deleted successfully" });
});
