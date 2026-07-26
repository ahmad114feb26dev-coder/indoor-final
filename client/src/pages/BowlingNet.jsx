import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { Target, Calendar, CheckCircle2 } from "lucide-react";
import { sportApi } from "../services/sportApi";

const fallbackImg = "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop";

const formatImageUrl = (url, fallback) => {
  if (!url) return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const BowlingNet = () => {
  const [sportData, setSportData] = useState(null);

  useEffect(() => {
    const fetchSportData = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success && res.data.length > 0) {
          const matched = res.data.find((s) => s.slug === "bowling-net");
          if (matched) setSportData(matched);
        }
      } catch (err) {
        console.error("Error loading bowling sport module:", err);
      }
    };
    fetchSportData();
  }, []);

  const title = sportData?.name || "Bowling Net";
  const description = sportData?.description || "Fine-tune your bowling speed, seam position, and pitch mark consistency with precision digital speed gun tracking and target zone mats.";
  const displayImage = formatImageUrl(sportData?.coverImage, fallbackImg);

  return (
    <div className="bg-arenaBlack text-white min-h-screen font-body">
      {/* Hero Header */}
      <div className="relative py-20 bg-arenaDarkGrey border-l-4 border-l-neonGreen border-b border-arenaMediumGrey overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen/10 border border-neonGreen/40 rounded-full text-neonGreen text-xs font-semibold uppercase font-mono">
              <Target size={16} /> Radar Tracked Bowling Lanes
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white font-black">
              BOWLING <span className="text-neonGreen drop-shadow-glow">RADAR LANES</span>
            </h1>
            <p className="text-gray-300 text-base leading-relaxed">
              {description}
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=bowling-net"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider font-bold rounded-xl hover:shadow-glow hover:scale-105 transition-all"
              >
                <Calendar size={20} /> Book Bowling Lane (Rs. 2,000/hr)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-neonGreen/60 shadow-glow-lg h-96 relative bg-arenaBlack">
            <img
              src={displayImage}
              alt={title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = fallbackImg;
              }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Stalker Pitch Radar Gun</h3>
            <p className="text-sm text-gray-400">Displays real-time bowling velocity in km/h on a scoreboard display at the end of every run-up.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Target Zone Pitching Grid</h3>
            <p className="text-sm text-gray-400">High-visibility target lines for practicing good length, yorkers, and bouncers.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Extended Run-Up Strip</h3>
            <p className="text-sm text-gray-400">Full 25-meter approach run-up area for fast bowlers to build full momentum.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="bowling"
            title={title}
            description="Book your dedicated fast-bowling lane with digital radar velocity tracking."
            price="Rs. 2,000"
            duration="60 min"
            image={displayImage}
            slug="bowling-net"
            ctaText="Select Time Slot"
          />
        </div>
      </div>
    </div>
  );
};

export default BowlingNet;
