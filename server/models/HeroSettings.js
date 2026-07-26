const mongoose = require("mongoose");

const heroSettingsSchema = new mongoose.Schema(
  {
    badgeText: {
      type: String,
      default: "Premium Indoor Cricket Experience",
    },
    titleLine1: {
      type: String,
      default: "STEP UP TO",
    },
    titleLine2: {
      type: String,
      default: "THE CREASE",
    },
    description: {
      type: String,
      default:
        "State-of-the-art turf, stadium-grade lighting, and instant slot booking. Train, compete, and play your best game any hour of the day.",
    },
    bgImage: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop",
    },
    ctaButtonText: {
      type: String,
      default: "Book Your Slot Now",
    },
    secondaryButtonText: {
      type: String,
      default: "View Gallery",
    },
    stats: {
      type: [
        {
          value: String,
          label: String,
          sublabel: String,
        },
      ],
      default: [
        {
          value: "12",
          label: "Pro Turf Lanes",
          sublabel: "Professional-grade lanes designed for every game and every skill level.",
        },
        {
          value: "24/7",
          label: "Open Access",
          sublabel: "Your game, your time—play whenever inspiration strikes.",
        },
        {
          value: "4.9",
          label: "Player Rating",
          sublabel: "A top-rated destination where players keep coming back.",
        },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("HeroSettings", heroSettingsSchema);
