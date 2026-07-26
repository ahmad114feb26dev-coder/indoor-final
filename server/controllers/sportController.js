const Sport = require("../models/Sport");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Get all sports modules (Public)
// @route   GET /api/sports
// @access  Public
exports.getSports = asyncHandler(async (req, res) => {
  const sports = await Sport.find({ isActive: true }).sort({ displayOrder: 1 });
  res.status(200).json({ success: true, count: sports.length, data: sports });
});

// @desc    Get single sport module by slug
// @route   GET /api/sports/:slug
// @access  Public
exports.getSportBySlug = asyncHandler(async (req, res) => {
  const sport = await Sport.findOne({ slug: req.params.slug });

  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport module not found" });
  }

  res.status(200).json({ success: true, data: sport });
});

// Admin Controllers
exports.getAllSportsAdmin = asyncHandler(async (req, res) => {
  const sports = await Sport.find().sort({ displayOrder: 1 });
  res.status(200).json({ success: true, count: sports.length, data: sports });
});

exports.createSport = asyncHandler(async (req, res) => {
  let sportData = { ...req.body };
  if (req.file) {
    sportData.coverImage = `/uploads/${req.file.filename}`;
  }
  if (typeof sportData.operatingHours === "string") {
    try {
      sportData.operatingHours = JSON.parse(sportData.operatingHours);
    } catch (e) {}
  }
  const sport = await Sport.create(sportData);
  res.status(201).json({ success: true, data: sport });
});

exports.updateSport = asyncHandler(async (req, res) => {
  let sportData = { ...req.body };
  if (req.file) {
    sportData.coverImage = `/uploads/${req.file.filename}`;
  }
  if (typeof sportData.operatingHours === "string") {
    try {
      sportData.operatingHours = JSON.parse(sportData.operatingHours);
    } catch (e) {}
  }
  const sport = await Sport.findByIdAndUpdate(req.params.id, sportData, {
    new: true,
    runValidators: true,
  });
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport module not found" });
  }
  res.status(200).json({ success: true, data: sport });
});

exports.deleteSport = asyncHandler(async (req, res) => {
  const sport = await Sport.findByIdAndDelete(req.params.id);
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport module not found" });
  }
  res.status(200).json({ success: true, message: "Sport module deleted successfully" });
});
