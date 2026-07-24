const HeroContent = require("../models/HeroContent");

// Get Hero Content
const getHeroContent = async (req, res) => {
  try {
    let hero = await HeroContent.findOne();
    if (!hero) {
      hero = await HeroContent.create({}); // Default create if not exists
    }
    res.status(200).json({ success: true, hero });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Hero Content (Admin Only)
const updateHeroContent = async (req, res) => {
  try {
    let hero = await HeroContent.findOne();
    if (!hero) {
      hero = await HeroContent.create(req.body);
    } else {
      hero = await HeroContent.findByIdAndUpdate(hero._id, req.body, { new: true });
    }
    res.status(200).json({ success: true, hero });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getHeroContent, updateHeroContent };