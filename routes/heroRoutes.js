const express = require("express");
const router = express.Router();
const { getHeroContent, updateHeroContent } = require("../controllers/heroController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", getHeroContent);
router.put("/", protect, adminOnly, updateHeroContent);

module.exports = router;