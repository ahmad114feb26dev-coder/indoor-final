const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Package tier name is required (e.g. Pro, Best, VIP)"],
    },
    sport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sport",
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Package price is required"],
    },
    durationMinutes: {
      type: Number,
      default: 60,
    },
    features: [
      {
        type: String,
        required: true,
      },
    ],
    highlightBadge: {
      type: String,
      default: null,
    },
    displayOrder: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Package", packageSchema);
