const GalleryImage = require("../models/GalleryImage");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Get gallery images
// @route   GET /api/gallery
// @access  Public
exports.getGalleryImages = asyncHandler(async (req, res) => {
  const { category } = req.query;
  let filter = {};
  if (category && category !== "All") {
    filter.category = category;
  }

  const images = await GalleryImage.find(filter).sort({ uploadedAt: -1 });
  res.status(200).json({ success: true, count: images.length, data: images });
});

// Admin Controllers
exports.uploadGalleryImage = asyncHandler(async (req, res) => {
  const { caption, category, imageUrl: bodyUrl } = req.body;

  let imageUrl = bodyUrl;
  if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
  }

  if (!imageUrl) {
    return res.status(400).json({ success: false, message: "Image is required" });
  }

  const image = await GalleryImage.create({
    imageUrl,
    caption: caption || "",
    category: category || "Arena Facility",
  });

  res.status(201).json({ success: true, data: image });
});

exports.deleteGalleryImage = asyncHandler(async (req, res) => {
  const image = await GalleryImage.findByIdAndDelete(req.params.id);
  if (!image) {
    return res.status(404).json({ success: false, message: "Gallery image not found" });
  }
  res.status(200).json({ success: true, message: "Gallery image deleted successfully" });
});
