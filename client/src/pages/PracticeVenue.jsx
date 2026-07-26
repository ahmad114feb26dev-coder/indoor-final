import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { Trophy, Calendar, CheckCircle2 } from "lucide-react";
import { sportApi } from "../services/sportApi";

const fallbackImg = "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop";

const formatImageUrl = (url, fallback) => {
  if (!url) return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const PracticeVenue = () => {
  const [sportData, setSportData] = useState(null);

  useEffect(() => {
    const fetchSportData = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success && res.data.length > 0) {
          const matched = res.data.find((s) => s.slug === "practice-match-venue");
          if (matched) setSportData(matched);
        }
      } catch (err) {
        console.error("Error loading practice venue sport module:", err);
      }
    };
    fetchSportData();
  }, []);

  const title = sportData?.name || "Practice Match Venue";
  const description = sportData?.description || "Book the entire indoor arena for 6v6 or 8v8 tape-ball & leather-ball practice matches. Includes spectator seating gallery, digital scoreboard, and match umpire.";
  const displayImage = formatImageUrl(sportData?.coverImage, fallbackImg);

  return (
    <div className="bg-arenaBlack text-white min-h-screen font-body">
      {/* Hero Header */}
      <div className="relative py-20 bg-arenaBlack border-2 border-neonGreen shadow-glow-lg overflow-hidden my-8 max-w-7xl mx-auto rounded-3xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen text-arenaBlack rounded-full text-xs font-display font-bold uppercase tracking-wider">
              <Trophy size={16} /> Premium Arena Venue Booking
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white font-black">
              PRACTICE MATCH <span className="text-neonGreen drop-shadow-glow">FULL VENUE</span>
            </h1>
            <p className="text-gray-300 text-base leading-relaxed">
              {description}
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=practice-match-venue"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider font-bold rounded-xl hover:shadow-glow hover:scale-105 transition-all"
              >
                <Calendar size={20} /> Book Full Venue (Rs. 7,500 / 2 hrs)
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
            <h3 className="font-display text-xl uppercase text-white font-bold">Full Arena Enclosure</h3>
            <p className="text-sm text-gray-400">Exclusive access to the full pitch boundaries, high ceiling clearances, and team benches.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Electronic LED Scoreboard</h3>
            <p className="text-sm text-gray-400">Live score display showing runs, overs, wickets, and run-rate during team matches.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white font-bold">Match Umpire Provided</h3>
            <p className="text-sm text-gray-400">Certified arena umpire available upon request to oversee match rules and scoring.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="practice"
            title={title}
            description="Full arena booking for 6v6 or 8v8 tape-ball & leather-ball practice matches. High ceilings, electronic scoreboard, and spectator seating."
            price="Rs. 7,500"
            duration="120 min arena"
            image={displayImage}
            slug="practice-match-venue"
            ctaText="Book Arena Now"
          />
        </div>
      </div>
    </div>
  );
};

export default PracticeVenue;
