const mongoose = require("mongoose");

const premiumCardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Card title is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
    },
    durationMinutes: {
      type: Number,
      default: 60,
    },
    description: {
      type: String,
      default: "",
    },
    features: {
      type: [String],
      default: [],
    },
    highlightBadge: {
      type: String,
      enum: ["POPULAR", "PRO", "VIP", "NEW", ""],
      default: "POPULAR",
    },
    image: {
      type: String,
      default: "",
    },
    displayOrder: {
      type: Number,
      default: 1,
    },
    isSelected: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PremiumCard", premiumCardSchema);
