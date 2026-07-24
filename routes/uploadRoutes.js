const express = require("express");
const router = express.Router();
const { uploadImage } = require("../controllers/uploadController");
const upload = require("../middleware/upload");
const { protect, adminOnly } = require("../middleware/auth");

router.post("/", protect, adminOnly, upload.single("image"), uploadImage);

module.exports = router;