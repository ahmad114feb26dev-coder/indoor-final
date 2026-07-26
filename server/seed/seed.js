require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Sport = require("../models/Sport");
const Package = require("../models/Package");
const Slot = require("../models/Slot");
const Blog = require("../models/Blog");
const GalleryImage = require("../models/GalleryImage");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/indoor-arena";

const getYMD = (dateObj) => {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await User.deleteMany({});
    await Sport.deleteMany({});
    await Package.deleteMany({});
    await Slot.deleteMany({});
    await Blog.deleteMany({});
    await GalleryImage.deleteMany({});

    console.log("Cleared existing collections.");

    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_SEED_EMAIL || "admin@example.com";
    const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMe123!";
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || "10");
    const passwordHash = await bcrypt.hash(adminPassword, saltRounds);

    const admin = await User.create({
      name: "Arena Administrator",
      email: adminEmail,
      phone: "+92 300 0000000",
      passwordHash,
      role: "admin",
      isVerified: true,
      isActive: true,
    });
    console.log(`Seeded Admin Account: ${adminEmail}`);

    // Seed regular demo user
    const demoUserPassword = await bcrypt.hash("User123!", saltRounds);
    const demoUser = await User.create({
      name: "Zain Ahmed",
      email: "zain@example.com",
      phone: "+92 321 9876543",
      passwordHash: demoUserPassword,
      role: "user",
      isVerified: true,
      isActive: true,
    });
    console.log(`Seeded Demo User: zain@example.com`);

    // 2. Seed Sports
    const sportsData = [
      {
        name: "Cricket Nets",
        slug: "cricket-nets",
        description: "Professional indoor cricket turfs equipped with automated bowling machines, LED floodlights, and premium seam nets. Ideal for batting practice & bowling drills.",
        coverImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop",
        icon: "Cricket",
        slotDurationMinutes: 60,
        operatingHours: { open: "08:00", close: "23:00" },
      },
      {
        name: "Badminton Court",
        slug: "badminton-court",
        description: "BWF-standard synthetic court mats with non-marking rubberized grip, anti-glare overhead stadium lighting, and climate control.",
        coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop",
        icon: "Activity",
        slotDurationMinutes: 60,
        operatingHours: { open: "08:00", close: "23:00" },
      },
      {
        name: "Bowling Net",
        slug: "bowling-net",
        description: "Dedicated fast-bowling & spin-bowling lanes featuring pitch radar speed guns, video analysis feedback, and high-impact target zones.",
        coverImage: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop",
        icon: "Target",
        slotDurationMinutes: 60,
        operatingHours: { open: "08:00", close: "23:00" },
      },
      {
        name: "Practice Match Venue",
        slug: "practice-match-venue",
        description: "Full indoor arena booking for 6v6 or 8v8 tape-ball & leather-ball practice matches. High ceilings, spectator seating, and scoreboard integration.",
        coverImage: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop",
        icon: "Trophy",
        slotDurationMinutes: 120,
        operatingHours: { open: "09:00", close: "23:00" },
      },
    ];

    const sports = await Sport.insertMany(sportsData);
    console.log(`Seeded ${sports.length} Sports modules.`);

    // 3. Seed Packages (LANE BOOKING, COACHING SESSION, VIP LOUNGE ACCESS)
    const cricketSport = sports.find((s) => s.slug === "cricket-nets") || sports[0];

    const packagesData = [
      {
        name: "LANE BOOKING",
        sport: cricketSport._id,
        image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop",
        price: 2500,
        durationMinutes: 60,
        description: "Premium turf lane with full cricket setup, bowling machine available.",
        features: ["Standard Lane Access", "Basic Gear Provided", "Locker & Shower Access"],
        highlightBadge: "POPULAR",
        displayOrder: 1,
      },
      {
        name: "COACHING SESSION",
        sport: cricketSport._id,
        image: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop",
        price: 5000,
        durationMinutes: 60,
        description: "Professional coaching with video analysis and personalized training plans.",
        features: ["Premium Lane Access", "Pro Coaching & Video Analysis", "Speed Gun Radar Access"],
        highlightBadge: "PRO",
        displayOrder: 2,
      },
      {
        name: "VIP LOUNGE ACCESS",
        sport: cricketSport._id,
        image: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=600&auto=format&fit=crop",
        price: 3000,
        durationMinutes: 60,
        description: "Exclusive lounge with live match streaming, premium seating & refreshments.",
        features: ["Exclusive VIP Lounge Access", "Live Match Streaming", "Premium Refreshments"],
        highlightBadge: "VIP",
        displayOrder: 3,
      },
    ];

    const seededPackages = await Package.insertMany(packagesData);
    console.log(`Seeded ${seededPackages.length} Premium Packages.`);

    console.log("Seeding complete successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedData();
