import React, { useEffect, useState } from "react";
import { featureApi } from "../services/featureApi";
import { Zap, ShieldCheck, Video, Dumbbell, Coffee, Lock } from "lucide-react";

const formatImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const defaultFeaturesList = [
  {
    emoji: "💡",
    title: "Stadium Lighting",
    description: "Professional floodlights for day & night play",
  },
  {
    emoji: "🌿",
    title: "Pro Turf",
    description: "ICC-standard artificial turf with proper bounce",
  },
  {
    emoji: "📹",
    title: "Video Analysis",
    description: "HD cameras for technique review and improvement",
  },
  {
    emoji: "🏋️",
    title: "Fitness Zone",
    description: "Dedicated gym area for cricket-specific training",
  },
  {
    emoji: "🍹",
    title: "Café & Lounge",
    description: "Premium refreshments and team gathering space",
  },
  {
    emoji: "🔒",
    title: "Secure Lockers",
    description: "Personal lockers for all your cricket gear",
  },
];

const FeaturesSection = () => {
  const [features, setFeatures] = useState(defaultFeaturesList);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
      const res = await featureApi.getFeatures();
      if (res.success && res.data.length > 0) {
        setFeatures(res.data);
      }
    } catch (err) {
      console.error("Error fetching features:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-arenaBlack">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold text-neonGreen uppercase tracking-widest block">
            ARENA AMENITIES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
            World-Class Arena Features
          </h2>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const cardImg = formatImageUrl(item.image);
            return (
              <div
                key={item._id || idx}
                className="bg-arenaDarkGrey border border-arenaMediumGrey/80 hover:border-neonGreen/60 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Optional Feature Background / Header Image */}
                {cardImg && (
                  <div className="h-36 -mx-6 -mt-6 mb-2 overflow-hidden relative">
                    <img
                      src={cardImg}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-arenaDarkGrey/40 to-transparent" />
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-arenaBlack border border-arenaMediumGrey group-hover:border-neonGreen flex items-center justify-center text-xl shrink-0 transition-colors shadow-inner">
                    <span>{item.emoji || "⚡"}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide group-hover:text-neonGreen transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
