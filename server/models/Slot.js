const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    sport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sport",
      required: true,
    },
    date: {
      type: String, // Format: YYYY-MM-DD
      required: [true, "Date is required"],
      index: true,
    },
    startTime: {
      type: String, // Format: HH:mm (24hr)
      required: [true, "Start time is required"],
    },
    endTime: {
      type: String, // Format: HH:mm (24hr)
      required: [true, "End time is required"],
    },
    isBooked: {
      type: Boolean,
      default: false,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Compound index to prevent duplicate slot generation for same sport, date & startTime
slotSchema.index({ sport: 1, date: 1, startTime: 1 }, { unique: true });

module.exports = mongoose.model("Slot", slotSchema);
