const HeroSettings = require("../models/HeroSettings");
const asyncHandler = require("../middleware/asyncHandler");

// Default hero fallback object
const defaultHero = {
  badgeText: "Premium Indoor Cricket Experience",
  titleLine1: "STEP UP TO",
  titleLine2: "THE CREASE",
  description:
    "State-of-the-art turf, stadium-grade lighting, and instant slot booking. Train, compete, and play your best game any hour of the day.",
  bgImage:
    "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop",
  ctaButtonText: "Book Your Slot Now",
  secondaryButtonText: "View Gallery",
  stats: [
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
};

// @desc    Get Hero Section settings
// @route   GET /api/hero
// @access  Public
exports.getHeroSettings = asyncHandler(async (req, res) => {
  let hero = await HeroSettings.findOne();
  if (!hero) {
    hero = await HeroSettings.create(defaultHero);
  }
  res.status(200).json({ success: true, data: hero });
});

// @desc    Update Hero Section settings
// @route   PUT /api/admin/hero
// @access  Private (Admin)
exports.updateHeroSettings = asyncHandler(async (req, res) => {
  const {
    badgeText,
    titleLine1,
    titleLine2,
    description,
    bgImage: bodyBgImage,
    ctaButtonText,
    secondaryButtonText,
    stats: statsInput,
  } = req.body;

  let bgImage = bodyBgImage;
  if (req.file) {
    bgImage = `/uploads/${req.file.filename}`;
  }

  let hero = await HeroSettings.findOne();

  if (!hero) {
    hero = new HeroSettings({});
  }

  if (badgeText !== undefined) hero.badgeText = badgeText;
  if (titleLine1 !== undefined) hero.titleLine1 = titleLine1;
  if (titleLine2 !== undefined) hero.titleLine2 = titleLine2;
  if (description !== undefined) hero.description = description;
  if (bgImage) hero.bgImage = bgImage;
  if (ctaButtonText !== undefined) hero.ctaButtonText = ctaButtonText;
  if (secondaryButtonText !== undefined) hero.secondaryButtonText = secondaryButtonText;

  if (statsInput) {
    let parsedStats = statsInput;
    if (typeof statsInput === "string") {
      try {
        parsedStats = JSON.parse(statsInput);
      } catch (e) {
        // Fallback
      }
    }
    if (Array.isArray(parsedStats)) {
      hero.stats = parsedStats;
    }
  }

  await hero.save();

  res.status(200).json({
    success: true,
    message: "Hero section settings updated successfully!",
    data: hero,
  });
});
