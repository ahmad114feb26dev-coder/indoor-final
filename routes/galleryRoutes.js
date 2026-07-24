const express = require("express");
const router = express.Router();
const { getGalleryImages, addGalleryImage, deleteGalleryImage } = require("../controllers/galleryController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", getGalleryImages);
router.post("/", protect, adminOnly, addGalleryImage);
router.delete("/:id", protect, adminOnly, deleteGalleryImage);

module.exports = router;