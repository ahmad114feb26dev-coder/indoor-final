const mongoose = require("mongoose");

const heroSchema = new mongoose.Schema({
  badgeText: { type: String, default: "★ Premium Indoor Cricket Experience" },
  titleLine1: { type: String, default: "STEP UP TO" },
  titleLine2: { type: String, default: "HELLO HASHMI" },
  description: { type: String, default: "KIA HALL HA" },
  bgImage: { type: String, default: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e" },
}, { timestamps: true });

module.exports = mongoose.model("HeroContent", heroSchema);