const mongoose = require("mongoose");

const featureSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Feature title is required"],
    },
    description: {
      type: String,
      required: [true, "Feature description is required"],
    },
    emoji: {
      type: String,
      default: "⚡",
    },
    icon: {
      type: String,
      default: "Zap",
    },
    image: {
      type: String,
      default: "",
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feature", featureSchema);
