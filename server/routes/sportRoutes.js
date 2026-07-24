const express = require("express");
const router = express.Router();
const { getSports, getSportBySlug } = require("../controllers/sportController");

router.get("/", getSports);
router.get("/:slug", getSportBySlug);

module.exports = router;
