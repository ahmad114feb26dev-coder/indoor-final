const express = require("express");
const router = express.Router();
const { getPremiumCards } = require("../controllers/premiumCardController");

// Public route — homepage reads from this
router.get("/", getPremiumCards);

module.exports = router;
