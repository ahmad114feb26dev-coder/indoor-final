const express = require("express");
const router = express.Router();
const { submitContactQuery, getAllQueries, updateQueryStatus } = require("../controllers/contactController");
const { contactValidation } = require("../middleware/validate");
const { protect, adminOnly } = require("../middleware/auth");

router.post("/", contactValidation, submitContactQuery);
router.get("/", protect, adminOnly, getAllQueries);
router.patch("/:id/status", protect, adminOnly, updateQueryStatus);

module.exports = router;
