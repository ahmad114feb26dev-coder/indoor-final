const PremiumCard = require("../models/PremiumCard");
const path = require("path");

// Default 3 cards seed data
const DEFAULT_CARDS = [
  {
    name: "LANE BOOKING",
    price: 2500,
    durationMinutes: 60,
    description: "Premium turf lane with full cricket setup, bowling machine available.",
    features: ["Standard Lane Access", "Basic Gear Provided", "Locker & Shower Access"],
    highlightBadge: "POPULAR",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop",
    displayOrder: 1,
    isSelected: false,
  },
  {
    name: "COACHING SESSION",
    price: 5000,
    durationMinutes: 60,
    description: "Professional coaching with video analysis and personalized training plans.",
    features: ["Premium Lane Access", "Pro Coaching & Video Analysis", "Speed Gun Radar Access"],
    highlightBadge: "PRO",
    image: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop",
    displayOrder: 2,
    isSelected: true,
  },
  {
    name: "VIP LOUNGE ACCESS",
    price: 3000,
    durationMinutes: 60,
    description: "Exclusive lounge with live match streaming, premium seating & refreshments.",
    features: ["Exclusive VIP Lounge Access", "Live Match Streaming", "Premium Refreshments"],
    highlightBadge: "VIP",
    image: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=600&auto=format&fit=crop",
    displayOrder: 3,
    isSelected: false,
  },
];

// GET /api/premium-cards — public
const getPremiumCards = async (req, res, next) => {
  try {
    let cards = await PremiumCard.find().sort("displayOrder");

    // Auto-seed 3 default cards if none exist
    if (cards.length === 0) {
      cards = await PremiumCard.insertMany(DEFAULT_CARDS);
    }

    res.json({ success: true, data: cards });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/premium-cards/:id — admin only
const updatePremiumCard = async (req, res, next) => {
  try {
    const { name, price, durationMinutes, description, features, highlightBadge, displayOrder, isSelected } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (price !== undefined) updateData.price = Number(price);
    if (durationMinutes !== undefined) updateData.durationMinutes = Number(durationMinutes);
    if (description !== undefined) updateData.description = description;
    if (features !== undefined) {
      updateData.features = typeof features === "string" ? JSON.parse(features) : features;
    }
    if (highlightBadge !== undefined) updateData.highlightBadge = highlightBadge;
    if (displayOrder !== undefined) updateData.displayOrder = Number(displayOrder);
    if (isSelected !== undefined) updateData.isSelected = isSelected === "true" || isSelected === true;

    // Handle uploaded image
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    } else if (req.body.imageUrl) {
      updateData.image = req.body.imageUrl;
    }

    const card = await PremiumCard.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

    if (!card) {
      return res.status(404).json({ success: false, message: "Premium card not found" });
    }

    res.json({ success: true, data: card, message: "Premium card updated successfully" });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/premium-cards/seed — admin only (force re-seed)
const seedPremiumCards = async (req, res, next) => {
  try {
    await PremiumCard.deleteMany({});
    const cards = await PremiumCard.insertMany(DEFAULT_CARDS);
    res.json({ success: true, data: cards, message: "Premium cards re-seeded successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPremiumCards, updatePremiumCard, seedPremiumCards };
