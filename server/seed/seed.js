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

    // 3. Seed Packages (Pro, Best, VIP for each sport)
    const packagesData = [];

    sports.forEach((s) => {
      let basePrice = 2500;
      if (s.slug === "badminton-court") basePrice = 1800;
      if (s.slug === "bowling-net") basePrice = 2000;
      if (s.slug === "practice-match-venue") basePrice = 7500;

      packagesData.push(
        {
          name: "Pro",
          sport: s._id,
          price: basePrice,
          durationMinutes: s.slotDurationMinutes,
          features: ["Standard Lane Access", "Basic Equipment (Balls/Shuttles)", "Locker Access"],
          highlightBadge: null,
          displayOrder: 1,
        },
        {
          name: "Best",
          sport: s._id,
          price: Math.round(basePrice * 1.4),
          durationMinutes: s.slotDurationMinutes,
          features: ["Premium Lane Access", "Pro Bats & Gear Provided", "Speed Gun Radar Access", "Complimentary Energy Drinks"],
          highlightBadge: "Most Popular",
          displayOrder: 2,
        },
        {
          name: "VIP",
          sport: s._id,
          price: Math.round(basePrice * 2.0),
          durationMinutes: s.slotDurationMinutes,
          features: ["Exclusive Arena Lane", "Automated Machine Unlimited Balls", "High-Definition Video Match Analysis", "Private VIP Lounge & Refreshments"],
          highlightBadge: "Premium",
          displayOrder: 3,
        }
      );
    });

    await Package.insertMany(packagesData);
    console.log(`Seeded ${packagesData.length} Packages.`);

    // 4. Seed Rolling 14 Days Slots
    const slotsData = [];
    const today = new Date();

    for (let d = 0; d < 14; d++) {
      const slotDate = new Date(today);
      slotDate.setDate(slotDate.getDate() + d);
      const dateStr = getYMD(slotDate);

      for (const s of sports) {
        const duration = s.slotDurationMinutes;
        const [openH] = s.operatingHours.open.split(":").map(Number);
        const [closeH] = s.operatingHours.close.split(":").map(Number);

        for (let h = openH; h + Math.floor(duration / 60) <= closeH; h += Math.ceil(duration / 60)) {
          const startTime = `${h.toString().padStart(2, "0")}:00`;
          const endH = h + Math.ceil(duration / 60);
          const endTime = `${endH.toString().padStart(2, "0")}:00`;

          // Randomly mark a few slots booked/blocked for realistic UI testing
          const isBooked = d === 0 && (h === 18 || h === 19);
          const isBlocked = d === 1 && h === 14;

          slotsData.push({
            sport: s._id,
            date: dateStr,
            startTime,
            endTime,
            isBooked,
            isBlocked,
          });
        }
      }
    }

    await Slot.insertMany(slotsData);
    console.log(`Seeded ${slotsData.length} Slots over 14 days.`);

    // 5. Seed Blogs
    const blogsData = [
      {
        title: "Mastering Indoor Tape-Ball Bowling in Lahore",
        slug: "mastering-indoor-tape-ball-bowling-in-lahore",
        excerpt: "Learn how to optimize your pace, swing, and seam position under floodlights in an indoor turf environment.",
        content: "Indoor cricket requires specialized technique due to turf bounce and wall rebounds. In this article, our senior coaches break down how to grip the tape-ball, maximize your yorker accuracy, and use radar feedback to build speed.",
        coverImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop",
        author: "Coach Ahsan Riaz",
        tags: ["Cricket", "Training", "Lahore"],
        status: "published",
        publishedAt: new Date(),
      },
      {
        title: "5 Essential Footwork Drills for Badminton Speed",
        slug: "5-essential-footwork-drills-for-badminton-speed",
        excerpt: "Improve your agility and reaction time on synthetic courts with these professional footwork routines.",
        content: "Badminton is one of the fastest racket sports in the world. Developing crisp footwork allows you to reach the shuttle early and play offensive drops and smashes with precision. Read on for our step-by-step drills.",
        coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop",
        author: "Instructor Sara Khan",
        tags: ["Badminton", "Fitness", "Tips"],
        status: "published",
        publishedAt: new Date(),
      },
      {
        title: "Why Floodlight Night Cricket is Lahore's Favorite Sport",
        slug: "why-floodlight-night-cricket-is-lahores-favorite-sport",
        excerpt: "Discover how climate-controlled indoor arenas have transformed nighttime recreational sports in Punjab.",
        content: "Beat the heat during summer and escape the smog in winter — indoor arena facilities in Lahore offer year-round high-intensity cricket matches under crisp LED floodlighting.",
        coverImage: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop",
        author: "Editorial Team",
        tags: ["Arena", "Lahore Sports", "Community"],
        status: "published",
        publishedAt: new Date(),
      },
    ];

    await Blog.insertMany(blogsData);
    console.log(`Seeded ${blogsData.length} Blog posts.`);

    // 6. Seed Gallery Images
    const galleryData = [
      {
        imageUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop",
        caption: "Floodlit Indoor Cricket Turf Nets",
        category: "Cricket",
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop",
        caption: "BWF-Standard Synthetic Badminton Court",
        category: "Badminton",
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop",
        caption: "High-Speed Bowling Lanes & Radar Gun",
        category: "Bowling Net",
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop",
        caption: "Practice Match Pitch & Spectator Gallery",
        category: "Practice Match Venue",
      },
    ];

    await GalleryImage.insertMany(galleryData);
    console.log(`Seeded ${galleryData.length} Gallery images.`);

    console.log("Database Seeding Completed Successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error Seeding Database:", error);
    process.exit(1);
  }
};

seedData();
