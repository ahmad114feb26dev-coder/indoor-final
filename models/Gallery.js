const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    caption: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String, // e.g., 'cricket', 'badminton', 'facilities'
      default: "general",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Gallery", gallerySchema);