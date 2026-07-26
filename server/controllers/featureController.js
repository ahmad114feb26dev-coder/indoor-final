const Feature = require("../models/Feature");
const asyncHandler = require("../middleware/asyncHandler");

const defaultFeatures = [
  {
    title: "Stadium Lighting",
    description: "Professional floodlights for day & night play",
    emoji: "💡",
    icon: "Zap",
    displayOrder: 1,
  },
  {
    title: "Pro Turf",
    description: "ICC-standard artificial turf with proper bounce",
    emoji: "🌿",
    icon: "ShieldCheck",
    displayOrder: 2,
  },
  {
    title: "Video Analysis",
    description: "HD cameras for technique review and improvement",
    emoji: "📹",
    icon: "Video",
    displayOrder: 3,
  },
  {
    title: "Fitness Zone",
    description: "Dedicated gym area for cricket-specific training",
    emoji: "🏋️",
    icon: "Dumbbell",
    displayOrder: 4,
  },
  {
    title: "Café & Lounge",
    description: "Premium refreshments and team gathering space",
    emoji: "🍹",
    icon: "Coffee",
    displayOrder: 5,
  },
  {
    title: "Secure Lockers",
    description: "Personal lockers for all your cricket gear",
    emoji: "🔒",
    icon: "Lock",
    displayOrder: 6,
  },
];

// @desc    Get all arena features
// @route   GET /api/features
// @access  Public
exports.getFeatures = asyncHandler(async (req, res) => {
  let features = await Feature.find().sort({ displayOrder: 1 });
  
  if (features.length === 0) {
    features = await Feature.insertMany(defaultFeatures);
  }

  res.status(200).json({ success: true, count: features.length, data: features });
});

// Admin Controllers
exports.createFeature = asyncHandler(async (req, res) => {
  let featureData = { ...req.body };
  if (req.file) {
    featureData.image = `/uploads/${req.file.filename}`;
  }
  const feature = await Feature.create(featureData);
  res.status(201).json({ success: true, data: feature });
});

exports.updateFeature = asyncHandler(async (req, res) => {
  let featureData = { ...req.body };
  if (req.file) {
    featureData.image = `/uploads/${req.file.filename}`;
  }
  const feature = await Feature.findByIdAndUpdate(req.params.id, featureData, {
    new: true,
    runValidators: true,
  });
  if (!feature) {
    return res.status(404).json({ success: false, message: "Feature not found" });
  }
  res.status(200).json({ success: true, data: feature });
});

exports.deleteFeature = asyncHandler(async (req, res) => {
  const feature = await Feature.findByIdAndDelete(req.params.id);
  if (!feature) {
    return res.status(404).json({ success: false, message: "Feature not found" });
  }
  res.status(200).json({ success: true, message: "Feature deleted successfully" });
});
