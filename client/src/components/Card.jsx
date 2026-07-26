import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const fallbackImages = {
  cricket: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop",
  badminton: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop",
  bowling: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop",
  practice: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop",
};

const formatImageUrl = (url, fallback) => {
  if (!url || typeof url !== "string" || url.trim() === "") return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const Card = ({
  variant = "cricket",
  title,
  description,
  price,
  duration = "60 min slot",
  image,
  slug,
  ctaText = "Book Now",
}) => {
  const getBadgeText = () => {
    switch (variant) {
      case "cricket":
        return "Popular";
      case "badminton":
        return "Pro Mat";
      case "bowling":
        return "Best Value";
      case "practice":
        return "VIP Venue";
      default:
        return "Popular";
    }
  };

  const defaultImg = fallbackImages[variant] || fallbackImages.cricket;
  const displayImg = formatImageUrl(image, defaultImg);

  return (
    <div className="card-3d-wrapper bg-arenaDarkGrey border border-arenaMediumGrey/80 hover:border-neonGreen rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group h-full relative font-body">
      {/* 3D Radial Background Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-neonGreen/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Top Image Header */}
      <div className="h-52 overflow-hidden relative bg-arenaBlack">
        <img
          src={displayImg}
          alt={title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultImg;
          }}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-arenaDarkGrey/30 to-transparent" />

        {/* Top-Right Neon Badge */}
        <span className="absolute top-3 right-3 px-3 py-1 bg-neonGreen text-arenaBlack font-display font-extrabold text-xs rounded-full uppercase tracking-wider shadow-glow">
          {getBadgeText()}
        </span>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 relative z-10 text-left">
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-black uppercase tracking-tight text-white group-hover:text-neonGreen transition-colors">
            {title}
          </h3>

          <div className="font-display text-xl font-extrabold text-neonGreen drop-shadow-[0_0_12px_rgba(58,229,127,0.5)]">
            {price}<span className="text-xs text-gray-400 font-normal"> / {duration}</span>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed font-body">
            {description}
          </p>
        </div>

        {/* Action CTA Button */}
        <Link
          to={`/booking?sport=${slug}`}
          className="w-full py-3 rounded-xl border border-neonGreen/60 text-neonGreen font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-neonGreen hover:text-arenaBlack hover:shadow-glow transition-all group-hover:scale-[1.02]"
        >
          <span>{ctaText}</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default Card;
