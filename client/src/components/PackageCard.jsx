import React from "react";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const packageThumbnails = {
  "LANE BOOKING": "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop",
  "COACHING SESSION": "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop",
  "VIP LOUNGE ACCESS": "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=600&auto=format&fit=crop",
  Pro: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop",
  Best: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop",
  VIP: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=600&auto=format&fit=crop",
};

const formatImageUrl = (url, fallback) => {
  if (!url || typeof url !== "string" || url.trim() === "") return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const PackageCard = ({ packageData = {}, isSelected = false, onSelect }) => {
  const navigate = useNavigate();
  const { name, title, price, description, features, highlightBadge, image: customImg } = packageData;

  const cardTitle = title || name || "LANE BOOKING";
  const fallbackImg = packageThumbnails[cardTitle] || packageThumbnails["LANE BOOKING"];
  const displayImage = formatImageUrl(customImg, fallbackImg);

  const getBadgeLabel = () => {
    if (highlightBadge) return highlightBadge;
    if (cardTitle === "LANE BOOKING" || cardTitle === "Pro") return "POPULAR";
    if (cardTitle === "COACHING SESSION" || cardTitle === "Best") return "PRO";
    if (cardTitle === "VIP LOUNGE ACCESS" || cardTitle === "VIP") return "VIP";
    return "POPULAR";
  };

  const handleCardClick = (e) => {
    if (e) e.stopPropagation();
    if (onSelect) {
      onSelect(packageData);
    } else {
      navigate("/booking");
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`bg-arenaDarkGrey border rounded-2xl overflow-hidden flex flex-col justify-between transition-all cursor-pointer group shadow-xl ${
        isSelected
          ? "border-neonGreen shadow-glow ring-2 ring-neonGreen/80 scale-[1.02]"
          : "border-arenaMediumGrey hover:border-neonGreen/80 hover:shadow-glow"
      }`}
    >
      {/* Top Image Thumbnail Header with Green Badge Overlay */}
      <div className="h-44 overflow-hidden relative bg-arenaBlack">
        <img
          src={displayImage}
          alt={`${cardTitle} Package`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImg;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-arenaDarkGrey/30 to-transparent" />
        <span className="absolute top-3 right-3 px-3 py-1 bg-neonGreen text-arenaBlack font-display font-extrabold text-[10px] rounded-full uppercase tracking-wider shadow-md">
          {getBadgeLabel()}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 font-body">
        <div className="space-y-2 text-left">
          <h3 className="font-display text-2xl font-black uppercase tracking-wide text-white group-hover:text-neonGreen transition-colors">
            {cardTitle}
          </h3>

          <div className="font-display text-2xl font-black text-neonGreen drop-shadow-glow">
            Rs. {price ? price.toLocaleString() : "2,500"}
            <span className="text-xs text-gray-400 font-normal"> / hr</span>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed font-body">
            {description ||
              (cardTitle === "LANE BOOKING"
                ? "Premium turf lane with full cricket setup, bowling machine available."
                : cardTitle === "COACHING SESSION"
                ? "Professional coaching with video analysis and personalized training plans."
                : "Exclusive lounge with live match streaming, premium seating & refreshments.")}
          </p>

          <div className="space-y-1.5 pt-3 border-t border-arenaMediumGrey text-xs text-gray-300">
            {features?.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Check size={14} className="text-neonGreen shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <button
          type="button"
          onClick={handleCardClick}
          className={`w-full py-3 rounded-xl font-display font-extrabold text-xs tracking-wider uppercase transition-all shadow-md ${
            isSelected
              ? "bg-neonGreen text-arenaBlack hover:shadow-glow"
              : "border border-neonGreen/60 text-neonGreen hover:bg-neonGreen hover:text-arenaBlack"
          }`}
        >
          {isSelected ? "Selected Tier" : "Book Now"}
        </button>
      </div>
    </div>
  );
};

export default PackageCard;
