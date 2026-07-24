const express = require("express");
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  cancelBooking,
} = require("../controllers/bookingController");
const { authenticateJWT } = require("../middleware/auth");

router.post("/", authenticateJWT, createBooking);
router.get("/my", authenticateJWT, getMyBookings);
router.put("/:id/cancel", authenticateJWT, cancelBooking);

module.exports = router;
