const express = require("express");
const router = express.Router();
const { getHeroSettings } = require("../controllers/heroController");

router.get("/", getHeroSettings);

module.exports = router;
