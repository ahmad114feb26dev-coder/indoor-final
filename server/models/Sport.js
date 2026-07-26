const mongoose = require("mongoose");

const sportSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Sport name is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    coverImage: {
      type: String,
      default: "",
    },
    icon: {
      type: String,
      default: "Activity",
    },
    slotDurationMinutes: {
      type: Number,
      default: 60,
    },
    operatingHours: {
      open: { type: String, default: "08:00" },
      close: { type: String, default: "23:00" },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    price: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sport", sportSchema);
