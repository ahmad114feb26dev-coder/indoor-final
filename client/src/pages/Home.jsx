import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import PackageCard from "../components/PackageCard";
import FeaturesSection from "../components/FeaturesSection";
import { heroApi } from "../services/heroApi";
import { sportApi } from "../services/sportApi";
import api from "../services/api";
import { Calendar, ArrowRight, Star } from "lucide-react";

const formatImageUrl = (url) => {
  if (!url) return "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop";
  if (url.startsWith("http://localhost:5000")) return url; // already full URL
  if (url.startsWith("/uploads")) return `http://localhost:5000${url}`;
  return url;
};

const Home = () => {
  const [hero, setHero] = useState({});
  const [sports, setSports] = useState([]);
  const [premiumCards, setPremiumCards] = useState([]);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const res = await heroApi.getHero();
        if (res.success && res.data) {
          setHero(res.data);
        }
      } catch (err) {
        console.error("Error fetching hero section data:", err);
      }
    };

    const fetchSportsData = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success && res.data.length > 0) {
          setSports(res.data);
        }
      } catch (err) {
        console.error("Error fetching sports data:", err);
      }
    };

    const fetchPremiumCards = async () => {
      try {
        const res = await api.get("/premium-cards");
        if (res.data.success && res.data.data.length > 0) {
          setPremiumCards(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching premium cards:", err);
      }
    };

    fetchHeroData();
    fetchSportsData();
    fetchPremiumCards();
  }, []);

  // scroll helpers removed — grid layout used instead

  // Default fallback stats matching verbatim user directive
  const defaultStats = [
    { value: "12", label: "Pro Turf Lanes", sublabel: "High-density synthetic pitch fields" },
    { value: "24/7", label: "Open Access", sublabel: "Floodlit daytime & night match slots" },
    { value: "4.9", label: "Player Rating", sublabel: "Rated by 1,200+ active athletes" },
  ];

  // Static fallback if API not yet loaded
  const samplePackages = [
    {
      name: "LANE BOOKING",
      price: 2500,
      durationMinutes: 60,
      description: "Premium turf lane with full cricket setup, bowling machine available.",
      features: ["Standard Lane Access", "Basic Gear Provided", "Locker & Shower Access"],
      highlightBadge: "POPULAR",
      isSelected: false,
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "COACHING SESSION",
      price: 5000,
      durationMinutes: 60,
      description: "Professional coaching with video analysis and personalized training plans.",
      features: ["Premium Lane Access", "Pro Coaching & Video Analysis", "Speed Gun Radar Access"],
      highlightBadge: "PRO",
      isSelected: true,
      image: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop",
    },
    {
      name: "VIP LOUNGE ACCESS",
      price: 3000,
      durationMinutes: 60,
      description: "Exclusive lounge with live match streaming, premium seating & refreshments.",
      features: ["Exclusive VIP Lounge Access", "Live Match Streaming", "Premium Refreshments"],
      highlightBadge: "VIP",
      isSelected: false,
      image: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=600&auto=format&fit=crop",
    },
  ];

  // Use live DB cards if loaded, else static fallback
  const packagesToDisplay = premiumCards.length > 0 ? premiumCards : samplePackages;

  // Default fallback items if database is empty
  const defaultModules = [
    {
      variant: "cricket",
      title: "Cricket Nets",
      description: "High-density synthetic cricket turf nets with automated bowling machines and LED stadium floodlights.",
      price: "Rs. 2,500",
      duration: "60 mins",
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop",
      slug: "cricket-nets",
      ctaText: "Book Cricket Net",
    },
    {
      variant: "badminton",
      title: "Badminton Court",
      description: "BWF-standard synthetic rubberized courts with anti-glare overhead lighting and climate control.",
      price: "Rs. 1,800",
      duration: "60 mins",
      image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop",
      slug: "badminton-court",
      ctaText: "Book Badminton",
    },
    {
      variant: "bowling",
      title: "Bowling Net",
      description: "Dedicated fast-bowling & spin-bowling lanes equipped with digital radar speed sensors.",
      price: "Rs. 2,000",
      duration: "60 mins",
      image: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop",
      slug: "bowling-net",
      ctaText: "Book Bowling Lane",
    },
    {
      variant: "practice",
      title: "Practice Match Venue",
      description: "Full indoor arena booking for 6v6 or 8v8 tape-ball & leather-ball practice matches with electronic scoreboard.",
      price: "Rs. 7,500",
      duration: "120 mins",
      image: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop",
      slug: "practice-match-venue",
      ctaText: "Book Practice Match",
    },
  ];

  // Dynamic modules from MongoDB — price comes directly from sport.price
  const displayModules = sports.length > 0
    ? sports.map((s) => {
        const defaultCover = s.slug.includes("badminton")
          ? defaultModules[1].image
          : s.slug.includes("bowling")
          ? defaultModules[2].image
          : s.slug.includes("practice")
          ? defaultModules[3].image
          : defaultModules[0].image;

        const priceDisplay = s.price && s.price > 0
          ? `Rs. ${s.price.toLocaleString()}`
          : s.slug === "badminton-court" ? "Rs. 1,800"
          : s.slug === "bowling-net" ? "Rs. 2,000"
          : s.slug === "practice-match-venue" ? "Rs. 7,500"
          : "Rs. 2,500";

        return {
          variant: s.slug.includes("badminton")
            ? "badminton"
            : s.slug.includes("bowling")
            ? "bowling"
            : s.slug.includes("practice")
            ? "practice"
            : "cricket",
          title: s.name,
          description: s.description || "State-of-the-art turf, stadium-grade floodlights, and automated slot scheduling.",
          price: priceDisplay,
          duration: `${s.slotDurationMinutes || 60} mins`,
          image: formatImageUrl(s.coverImage) || defaultCover,
          slug: s.slug,
          ctaText: `Book ${s.name}`,
        };
      })
    : defaultModules;

  const displayStats = (hero.stats && hero.stats.length > 0) ? hero.stats : defaultStats;

  return (
    <div className="bg-arenaBlack text-white min-h-screen font-body">
      {/* 1. HERO SECTION ALIGNED PERFECTLY WITH NAVBAR LOGO */}
      <section className="relative min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden border-b border-arenaMediumGrey py-6 lg:py-0">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={formatImageUrl(hero.bgImage)}
            alt="Arena Hero Background"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop";
            }}
            className="w-full h-full object-cover object-center opacity-40 scale-105 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-arenaBlack via-arenaBlack/90 to-arenaBlack/40" />
          <div className="absolute inset-0 bg-floodlight-radial opacity-70 pointer-events-none" />
        </div>

        {/* CONTAINER ALIGNED PERFECTLY WITH NAVBAR LOGO (max-w-7xl mx-auto px-4 sm:px-6 lg:px-8) */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">
          <div className="max-w-3xl space-y-4 sm:space-y-5 text-left">
            {/* Top Pill Badge */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-arenaDarkGrey/80 border border-arenaMediumGrey text-neonGreen text-xs font-semibold tracking-wide backdrop-blur-md">
                <Star size={13} className="fill-neonGreen text-neonGreen" />
                <span>{hero.badgeText || "Premium Indoor Cricket Experience"}</span>
              </div>
            </div>

            {/* Dynamic Main Heading */}
            <div className="space-y-0.5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white font-black leading-none">
                {hero.titleLine1 || "STEP UP TO"}
              </h1>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-neonGreen font-black leading-none drop-shadow-[0_0_30px_rgba(58,229,127,0.65)]">
                {hero.titleLine2 || "THE CREASE"}
              </h1>
            </div>

            {/* Subheading Paragraph */}
            <p className="text-gray-300 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              {hero.description || "State-of-the-art turf, stadium-grade lighting, and instant slot booking. Train, compete, and play your best game any hour of the day."}
            </p>

            {/* Pill CTA Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/booking"
                className="px-6 py-3 rounded-full bg-neonGreen text-arenaBlack font-bold text-sm hover:shadow-glow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                {hero.ctaButtonText || "Book Your Slot Now"} <ArrowRight size={16} />
              </Link>
              <Link
                to="/gallery"
                className="px-8 py-3 rounded-full bg-arenaDarkGrey/80 border border-arenaMediumGrey text-white font-bold text-sm hover:border-neonGreen hover:text-neonGreen transition-all backdrop-blur-md"
              >
                {hero.secondaryButtonText || "View Gallery"}
              </Link>
            </div>
          </div>

          {/* 3 HERO STAT CARDS - ALIGNED TO LEFT EDGE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {displayStats.map((st, idx) => (
              <div
                key={idx}
                className="bg-arenaDarkGrey/90 border border-arenaMediumGrey/80 hover:border-neonGreen/60 rounded-2xl p-4 backdrop-blur-md transition-all shadow-2xl flex flex-col items-center justify-center text-center space-y-1 group hover:-translate-y-1"
              >
                <span className="font-display text-3xl sm:text-4xl font-black text-neonGreen drop-shadow-[0_0_18px_rgba(58,229,127,0.65)] tracking-tight">
                  {st.value}
                </span>
                <span className="font-display font-bold text-xs uppercase text-white tracking-wide group-hover:text-neonGreen transition-colors">
                  {st.label}
                </span>
                <p className="text-[10px] text-gray-400 font-body leading-relaxed max-w-[200px] line-clamp-2">
                  {st.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cricket Ball Seam Stitch Divider */}
      <div className="seam-divider"></div>

      {/* 2. PACKAGES SECTION - STRICTLY 3 CARDS */}
      <section className="py-20 bg-arenaBlack">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-neonGreen uppercase tracking-widest block">
              OUR SERVICES
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-white">
              PREMIUM PACKAGES
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">
              Choose from our range of world-class indoor cricket experiences tailored for every player.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
            {packagesToDisplay.map((pkg, index) => (
              <PackageCard
                key={pkg._id || index}
                packageData={pkg}
                isSelected={pkg.isSelected || index === 1}
                onSelect={null}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cricket Ball Seam Stitch Divider */}
      <div className="seam-divider"></div>

      {/* 3. WORLD-CLASS SPORTS ARENAS — 4-COLUMN GRID */}
      <section className="py-24 bg-arenaDarkGrey relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neonGreen/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="space-y-2 text-left">
            <span className="text-xs font-mono font-bold text-neonGreen uppercase tracking-widest block">
              [ {displayModules.length} ACTIVE ARENA MODULES ]
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
              World-Class Sports Arenas
            </h2>
            <p className="text-gray-400 max-w-xl text-sm">
              Browse through all our active sports turfs and custom created modules.
            </p>
          </div>

          {/* 4-column responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayModules.map((module, idx) => (
              <Card
                key={module.slug || idx}
                variant={module.variant}
                title={module.title}
                description={module.description}
                price={module.price}
                duration={module.duration}
                image={module.image}
                slug={module.slug}
                ctaText={module.ctaText}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cricket Ball Seam Stitch Divider */}
      <div className="seam-divider"></div>

      {/* 4. FEATURES SECTION */}
      <FeaturesSection />

      {/* 5. CALL TO ACTION BAND */}
      <section className="py-16 bg-neonGreen text-arenaBlack relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-wider font-extrabold">
            READY TO STEP ONTO THE PITCH?
          </h2>
          <p className="text-lg font-medium text-arenaBlack/80 max-w-2xl mx-auto">
            Slots fill up fast for evening peak hours in Lahore. Reserve your preferred time slot in less than 60 seconds.
          </p>
          <div>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-arenaBlack text-white font-display text-xl uppercase tracking-wider hover:bg-arenaDarkGrey transition-all shadow-xl"
            >
              <Calendar size={22} className="text-neonGreen" />
              Book Arena Slot Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
