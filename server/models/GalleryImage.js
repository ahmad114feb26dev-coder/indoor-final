const mongoose = require("mongoose");

const galleryImageSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    caption: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["Cricket", "Badminton", "Bowling Net", "Practice Match Venue", "Arena Facility", "Blog Cover", "General"],
      default: "Arena Facility",
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GalleryImage", galleryImageSchema);
