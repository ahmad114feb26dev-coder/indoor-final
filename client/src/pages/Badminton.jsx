import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { Activity, Calendar, CheckCircle2 } from "lucide-react";
import { sportApi } from "../services/sportApi";

const fallbackImg = "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop";

const formatImageUrl = (url, fallback) => {
  if (!url) return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const Badminton = () => {
  const [sportData, setSportData] = useState(null);

  useEffect(() => {
    const fetchSportData = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success && res.data.length > 0) {
          const matched = res.data.find((s) => s.slug === "badminton-court");
          if (matched) setSportData(matched);
        }
      } catch (err) {
        console.error("Error loading badminton sport module:", err);
      }
    };
    fetchSportData();
  }, []);

  const title = sportData?.name || "Badminton Court";
  const description = sportData?.description || "Play singles or doubles on non-marking rubberized court mats with glare-free overhead LED lighting and climate-controlled court temperature.";
  const displayImage = formatImageUrl(sportData?.coverImage, fallbackImg);

  return (
    <div className="bg-arenaBlack text-white min-h-screen font-body">
      {/* Hero Header */}
      <div className="relative py-20 bg-arenaDarkGrey text-white border-b border-neonGreen overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen/20 border border-neonGreen rounded-full text-neonGreen text-xs font-bold font-mono uppercase">
              <Activity size={16} /> BWF Standard Matting
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white font-black">
              BADMINTON <span className="text-neonGreen drop-shadow-glow">COURTS</span>
            </h1>
            <p className="text-gray-300 text-base leading-relaxed font-medium">
              {description}
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=badminton-court"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider font-bold rounded-xl hover:shadow-glow hover:scale-105 transition-all"
              >
                <Calendar size={20} /> Book Badminton Court (Rs. 1,800/hr)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-neonGreen shadow-glow-lg h-96 relative bg-arenaBlack">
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
            <h3 className="font-display text-xl uppercase text-white font-bold">Shock-Absorbing Underlayment</h3>
            <p className="text-sm text-gray-400">Reduces knee joint stress and provides maximum traction for aggressive jump smashes.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Anti-Glare Lighting System</h3>
            <p className="text-sm text-gray-400">Positioned side-line lighting ensuring high shuttle visibility without blinding eyes on high drops.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Racket & Shuttlecock Rental</h3>
            <p className="text-sm text-gray-400">Yonex carbon-graphite rackets and tournament feather shuttles available on-site.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="badminton"
            title={title}
            description="Reserve your BWF court mat in DHA Lahore for singles or doubles play."
            price="Rs. 1,800"
            duration="60 min"
            image={displayImage}
            slug="badminton-court"
            ctaText="Select Time Slot"
          />
        </div>
      </div>
    </div>
  );
};

export default Badminton;
