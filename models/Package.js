const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Package name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
    },
    priceUnit: {
      type: String, // e.g. "/hr" or "" for flat rate
      default: "",
    },
    badge: {
      type: String, // "Popular", "Pro", "Best Value", "VIP"
      trim: true,
    },
    category: {
      type: String,
      enum: ["cricket", "badminton", "general"],
      default: "general",
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Package", packageSchema);
