const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    lane: {
      type: String,
      required: [true, "Lane is required"], // e.g. "Lane 1", "Badminton Court 2"
    },
    sport: {
      type: String,
      enum: ["cricket", "badminton"],
      default: "cricket",
    },
    date: {
      type: String, // stored as "YYYY-MM-DD" for simple string comparisons
      required: [true, "Date is required"],
    },
    startTime: {
      type: String, // 24hr format "HH:mm", e.g. "14:00"
      required: [true, "Start time is required"],
    },
    duration: {
      type: Number, // in hours, supports 0.5 increments
      required: [true, "Duration is required"],
      min: 0.5,
    },
    players: {
      type: Number,
      default: 2,
      min: 1,
    },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
    },
    price: {
      type: Number,
      required: true,
    },
    specialNotes: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Helpful compound index for fast lane/date overlap lookups
bookingSchema.index({ lane: 1, date: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
