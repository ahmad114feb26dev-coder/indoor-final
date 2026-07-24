import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { sportApi } from "../services/sportApi";
import Card from "../components/Card";
import PackageCard from "../components/PackageCard";
import { Calendar, ArrowRight, ShieldCheck, Zap, Award, Clock } from "lucide-react";

const Home = () => {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSports = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success) {
          setSports(res.data);
        }
      } catch (err) {
        console.error("Error fetching sports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSports();
  }, []);

  const samplePackages = [
    {
      name: "Pro",
      price: 2500,
      durationMinutes: 60,
      features: ["Standard Lane Access", "Basic Gear Provided", "Locker & Shower Access"],
      highlightBadge: null,
    },
    {
      name: "Best",
      price: 3500,
      durationMinutes: 60,
      features: ["Premium Lane Access", "Pro Gear Included", "Speed Gun Radar Access", "Complimentary Drinks"],
      highlightBadge: "Most Popular",
    },
    {
      name: "VIP",
      price: 5000,
      durationMinutes: 60,
      features: ["Exclusive VIP Arena Lane", "Automated Machine Unlimited Balls", "HD Video Match Recording", "Private Lounge Access"],
      highlightBadge: "Premium",
    },
  ];

  return (
    <div className="bg-arenaBlack text-white min-h-screen">
      {/* 1. HERO SECTION WITH SIGNATURE FLOODLIGHT GLOW */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-arenaMediumGrey">
        {/* Floodlight radial neon glow background */}
        <div className="absolute inset-0 bg-floodlight-radial opacity-80 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 text-center z-10 py-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-arenaDarkGrey border border-neonGreen/60 text-neonGreen text-xs font-semibold uppercase tracking-widest shadow-glow">
            <Zap size={14} /> Premier Indoor Sports Complex Lahore
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-wider uppercase text-white leading-none">
            DOMINATE THE <span className="text-neonGreen drop-shadow-[0_0_20px_rgba(57,255,20,0.5)]">TURF</span> UNDER FLOODLIGHTS
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Reserve professional indoor cricket nets, BWF synthetic badminton courts, radar-equipped bowling lanes, and full practice match venues in DHA Lahore.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neonGreen text-arenaBlack font-display text-xl tracking-wider uppercase hover:shadow-glow-lg transition-all flex items-center justify-center gap-2"
            >
              <Calendar size={22} />
              Book Time Slot Now
            </Link>
            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-arenaDarkGrey border border-arenaMediumGrey text-white font-display text-xl tracking-wider uppercase hover:border-neonGreen hover:text-neonGreen transition-all"
            >
              Explore Facilities
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-arenaMediumGrey/60">
            <div>
              <span className="font-display text-3xl text-neonGreen tabular-nums block">08:00 AM - 12:00 AM</span>
              <span className="text-xs text-gray-400 uppercase">Daily Operating Hours</span>
            </div>
            <div>
              <span className="font-display text-3xl text-white tabular-nums block">4 MODULES</span>
              <span className="text-xs text-gray-400 uppercase">Cricket, Badminton, Nets & Matches</span>
            </div>
            <div>
              <span className="font-display text-3xl text-neonGreen tabular-nums block">LED FLOODLIGHTS</span>
              <span className="text-xs text-gray-400 uppercase">Broadcast Standard Light</span>
            </div>
            <div>
              <span className="font-display text-3xl text-white tabular-nums block">DHA LAHORE</span>
              <span className="text-xs text-gray-400 uppercase">Prime Location Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cricket Ball Seam Stitch Divider */}
      <div className="seam-divider"></div>

      {/* 2. SPORTS MODULES HIGHLIGHTS (4 CARDS SECTION) */}
      <section className="py-20 bg-arenaDarkGrey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ ARENA MODULES ]</span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-white">
              CHOOSE YOUR SPORTS ARENA
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">
              Each module is custom engineered for peak athletic performance — featuring professional turf, equipment, and automated slot scheduling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
              variant="cricket"
              title="Cricket Nets"
              description="High-density synthetic cricket turf nets with automated bowling machines and LED stadium floodlights."
              price="Rs. 2,500"
              duration="60 min slot"
              image="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop"
              slug="cricket-nets"
              ctaText="Book Cricket Net"
            />

            <Card
              variant="badminton"
              title="Badminton Court"
              description="BWF-standard synthetic rubberized courts with anti-glare overhead lighting and climate control."
              price="Rs. 1,800"
              duration="60 min court"
              image="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop"
              slug="badminton-court"
              ctaText="Book Badminton"
            />

            <Card
              variant="bowling"
              title="Bowling Net"
              description="Dedicated fast-bowling & spin-bowling lanes equipped with digital radar speed sensors."
              price="Rs. 2,000"
              duration="60 min lane"
              image="https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop"
              slug="bowling-net"
              ctaText="Book Bowling Lane"
            />

            {/* Practice Match Venue — Full width feature card */}
            <Card
              variant="practice"
              title="Practice Match Venue"
              description="Full arena booking for 6v6 or 8v8 tape-ball & leather-ball practice matches. High ceilings, electronic scoreboard, and spectator seating gallery."
              price="Rs. 7,500"
              duration="120 min arena"
              image="https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop"
              slug="practice-match-venue"
              ctaText="Book Practice Match"
            />
          </div>
        </div>
      </section>

      {/* Cricket Ball Seam Stitch Divider */}
      <div className="seam-divider"></div>

      {/* 3. PRICING TIERS PREVIEW */}
      <section className="py-20 bg-arenaBlack">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ FLEXIBLE TIERS ]</span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-white">
              TRANSPARENT PRICING PACKAGES
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">
              Choose from Pro, Best, and VIP packages — tailored for individual practice, team matches, or VIP coaching sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
            {samplePackages.map((pkg, index) => (
              <PackageCard
                key={index}
                packageData={pkg}
                isSelected={pkg.name === "Best"}
                onSelect={() => {}}
              />
            ))}
          </div>

          <div className="text-center pt-6">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neonGreen text-arenaBlack font-bold text-sm hover:shadow-glow transition-all"
            >
              Customize & Select Package in Booking Engine <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE THE CREASE ARENA */}
      <section className="py-20 bg-arenaDarkGrey border-t border-arenaMediumGrey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-arenaBlack border border-arenaMediumGrey space-y-4 hover:border-neonGreen transition-all">
              <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center">
                <ShieldCheck className="text-neonGreen" size={28} />
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-white">Instant Lock Booking</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Our atomic slot generator prevents double-bookings. Select your date and time, lock your court instantly, and pay at the venue.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-arenaBlack border border-arenaMediumGrey space-y-4 hover:border-neonGreen transition-all">
              <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center">
                <Zap className="text-neonGreen" size={28} />
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-white">Pro LED Stadium Lighting</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                High-lumen, shadowless floodlighting gives players crystal clear visibility for fast bowling, batting shots, and badminton smashes.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-arenaBlack border border-arenaMediumGrey space-y-4 hover:border-neonGreen transition-all">
              <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center">
                <Award className="text-neonGreen" size={28} />
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-white">Radar & Video Tech</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Track ball velocity with pitch radar sensors and review your stroke play with optional high-definition video playback analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION BAND */}
      <section className="py-16 bg-neonGreen text-arenaBlack relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-wider">
            READY TO STEP ONTO THE PITCH?
          </h2>
          <p className="text-lg font-medium text-arenaBlack/80 max-w-2xl mx-auto">
            Slots fill up fast for evening peak hours in Lahore. Reserve your preferred time slot in less than 60 seconds.
          </p>
          <div>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-arenaBlack text-white font-display text-xl uppercase tracking-wider hover:bg-arenaDarkGrey transition-all shadow-xl"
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
