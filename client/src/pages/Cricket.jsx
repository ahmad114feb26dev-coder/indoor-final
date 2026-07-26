import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { CircleDot, Calendar, CheckCircle2 } from "lucide-react";
import { sportApi } from "../services/sportApi";

const fallbackImg = "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop";

const formatImageUrl = (url, fallback) => {
  if (!url) return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const Cricket = () => {
  const [sportData, setSportData] = useState(null);

  useEffect(() => {
    const fetchSportData = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success && res.data.length > 0) {
          const matched = res.data.find((s) => s.slug === "cricket-nets");
          if (matched) setSportData(matched);
        }
      } catch (err) {
        console.error("Error loading cricket sport module:", err);
      }
    };
    fetchSportData();
  }, []);

  const title = sportData?.name || "Cricket Nets";
  const description = sportData?.description || "Train on high-density synthetic grass turf lanes equipped with automated ball projection machines, digital speed feedback, and crisp LED floodlights.";
  const displayImage = formatImageUrl(sportData?.coverImage, fallbackImg);

  return (
    <div className="bg-arenaBlack text-white min-h-screen font-body">
      {/* Hero Header */}
      <div className="relative py-20 bg-arenaDarkGrey border-b border-arenaMediumGrey overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen/10 border border-neonGreen/40 rounded-full text-neonGreen text-xs font-semibold uppercase font-mono">
              <CircleDot size={16} /> Professional Sports Module
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white font-black">
              INDOOR <span className="text-neonGreen drop-shadow-glow">CRICKET TURF</span> NETS
            </h1>
            <p className="text-gray-300 text-base leading-relaxed">
              {description}
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=cricket-nets"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider font-bold rounded-xl hover:shadow-glow hover:scale-105 transition-all"
              >
                <Calendar size={20} /> Book Cricket Slot (Rs. 2,500/hr)
              </Link>
            </div>
          </div>

          {/* Dynamic Hero Banner Image */}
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
            <h3 className="font-display text-xl uppercase text-white font-bold">Automated Bowling Machine</h3>
            <p className="text-sm text-gray-400">Speeds up to 140 km/h with customizable inswing, outswing, and spin trajectories.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">High-Bounce Turf Matting</h3>
            <p className="text-sm text-gray-400">Engineered surface that mirrors natural clay pitch bounce and pace delivery.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Seam Mesh Netting</h3>
            <p className="text-sm text-gray-400">Heavy-duty safety nets designed for both hard leather-ball and tape-ball cricket.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="cricket"
            title={title}
            description="Book your 60-minute automated net session under floodlights in DHA Lahore."
            price="Rs. 2,500"
            duration="60 min"
            image={displayImage}
            slug="cricket-nets"
            ctaText="Select Time Slot"
          />
        </div>
      </div>
    </div>
  );
};

export default Cricket;
