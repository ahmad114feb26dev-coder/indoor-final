const Package = require("../models/Package");
const Sport = require("../models/Sport");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Get packages by sport slug or all
// @route   GET /api/packages?sport=cricket-nets
// @access  Public
exports.getPackages = asyncHandler(async (req, res) => {
  const { sport: sportSlug } = req.query;
  let query = {};

  if (sportSlug) {
    const sport = await Sport.findOne({ slug: sportSlug });
    if (!sport) {
      return res.status(404).json({ success: false, message: "Sport not found" });
    }
    query.sport = sport._id;
  }

  const packages = await Package.find(query).populate("sport", "name slug").sort({ displayOrder: 1 });
  res.status(200).json({ success: true, count: packages.length, data: packages });
});

// Admin Controllers
exports.createPackage = asyncHandler(async (req, res) => {
  let packageData = { ...req.body };
  if (req.file) {
    packageData.image = `/uploads/${req.file.filename}`;
  }
  if (typeof packageData.features === "string") {
    try {
      packageData.features = JSON.parse(packageData.features);
    } catch (e) {
      packageData.features = packageData.features.split(",").map((f) => f.trim()).filter(Boolean);
    }
  }
  const pkg = await Package.create(packageData);
  res.status(201).json({ success: true, data: pkg });
});

exports.updatePackage = asyncHandler(async (req, res) => {
  let packageData = { ...req.body };
  if (req.file) {
    packageData.image = `/uploads/${req.file.filename}`;
  }
  if (typeof packageData.features === "string") {
    try {
      packageData.features = JSON.parse(packageData.features);
    } catch (e) {
      packageData.features = packageData.features.split(",").map((f) => f.trim()).filter(Boolean);
    }
  }
  const pkg = await Package.findByIdAndUpdate(req.params.id, packageData, {
    new: true,
    runValidators: true,
  });
  if (!pkg) {
    return res.status(404).json({ success: false, message: "Package not found" });
  }
  res.status(200).json({ success: true, data: pkg });
});

exports.deletePackage = asyncHandler(async (req, res) => {
  const pkg = await Package.findByIdAndDelete(req.params.id);
  if (!pkg) {
    return res.status(404).json({ success: false, message: "Package not found" });
  }
  res.status(200).json({ success: true, message: "Package deleted successfully" });
});
