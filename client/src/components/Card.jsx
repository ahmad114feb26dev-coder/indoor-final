import React from "react";
import { Link } from "react-router-dom";
import { CircleDot, Activity, Target, Trophy, Clock, ArrowRight } from "lucide-react";

const getModuleIcon = (variant) => {
  switch (variant) {
    case "cricket":
      return <CircleDot className="text-neonGreen" size={24} />;
    case "badminton":
      return <Activity className="text-arenaBlack" size={24} />;
    case "bowling":
      return <Target className="text-neonGreen" size={24} />;
    case "practice":
      return <Trophy className="text-neonGreen" size={28} />;
    default:
      return <CircleDot className="text-neonGreen" size={24} />;
  }
};

const Card = ({
  variant = "cricket", // cricket | badminton | bowling | practice
  title,
  description,
  price,
  duration = "60 min slot",
  image,
  slug,
  ctaText = "Book Now",
}) => {
  // 1. Cricket Nets — solid black card header band, neon-green cricket icon, neon-green price text.
  if (variant === "cricket") {
    return (
      <div className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-xl overflow-hidden shadow-lg hover:border-neonGreen/60 transition-all flex flex-col group">
        {/* Solid Black Header Band */}
        <div className="bg-arenaBlack px-6 py-4 border-b border-arenaMediumGrey flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-arenaMediumGrey flex items-center justify-center">
              {getModuleIcon("cricket")}
            </div>
            <h3 className="font-display text-xl tracking-wide text-white uppercase">{title}</h3>
          </div>
          <span className="text-xs text-neonGreen font-semibold px-2.5 py-1 bg-neonGreen/10 border border-neonGreen/30 rounded-full">
            Cricket Turf
          </span>
        </div>

        {/* Image */}
        {image && (
          <div className="h-48 overflow-hidden relative">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-transparent to-transparent" />
          </div>
        )}

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <p className="text-sm text-gray-300 leading-relaxed">{description}</p>
          <div className="pt-4 border-t border-arenaMediumGrey flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 block">Starting From</span>
              <span className="font-display text-2xl text-neonGreen tabular-nums">{price}</span>
              <span className="text-xs text-gray-400 ml-1">/ {duration}</span>
            </div>
            <Link
              to={`/booking?sport=${slug}`}
              className="px-4 py-2.5 rounded-md bg-neonGreen text-arenaBlack font-bold text-sm hover:shadow-glow transition-all flex items-center gap-1.5"
            >
              {ctaText} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. Badminton Court — neon-green outlined card (transparent/white body), shuttlecock/activity icon, black text.
  if (variant === "badminton") {
    return (
      <div className="bg-white border-2 border-neonGreen rounded-xl overflow-hidden shadow-glow hover:scale-[1.02] transition-all flex flex-col">
        {/* Header */}
        <div className="bg-neonGreen/10 px-6 py-4 border-b border-neonGreen/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-neonGreen flex items-center justify-center">
              {getModuleIcon("badminton")}
            </div>
            <h3 className="font-display text-xl tracking-wide text-arenaBlack uppercase">{title}</h3>
          </div>
          <span className="text-xs font-bold text-arenaBlack px-2.5 py-1 bg-neonGreen rounded-full">
            BWF Standard
          </span>
        </div>

        {/* Image */}
        {image && (
          <div className="h-48 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
          <p className="text-sm text-gray-800 leading-relaxed font-medium">{description}</p>
          <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 block">Base Court Fee</span>
              <span className="font-display text-2xl text-arenaBlack tabular-nums">{price}</span>
              <span className="text-xs text-gray-500 ml-1">/ {duration}</span>
            </div>
            <Link
              to={`/booking?sport=${slug}`}
              className="px-4 py-2.5 rounded-md bg-arenaBlack text-white hover:bg-neonGreen hover:text-arenaBlack font-bold text-sm transition-all flex items-center gap-1.5"
            >
              {ctaText} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Bowling Net — black card with a neon-green glowing left border, bowling/net icon.
  if (variant === "bowling") {
    return (
      <div className="bg-arenaDarkGrey border-l-4 border-l-neonGreen border border-arenaMediumGrey rounded-xl overflow-hidden shadow-lg hover:border-l-neonGreen hover:shadow-glow transition-all flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-arenaMediumGrey flex items-center justify-between bg-arenaBlack/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-arenaMediumGrey flex items-center justify-center border border-neonGreen/40">
              {getModuleIcon("bowling")}
            </div>
            <h3 className="font-display text-xl tracking-wide text-white uppercase">{title}</h3>
          </div>
          <span className="text-xs text-neonGreen font-mono">RADAR TRACKED</span>
        </div>

        {/* Image */}
        {image && (
          <div className="h-48 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <p className="text-sm text-gray-300 leading-relaxed">{description}</p>
          <div className="pt-4 border-t border-arenaMediumGrey flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 block">Rate</span>
              <span className="font-display text-2xl text-neonGreen tabular-nums">{price}</span>
              <span className="text-xs text-gray-400 ml-1">/ {duration}</span>
            </div>
            <Link
              to={`/booking?sport=${slug}`}
              className="px-4 py-2.5 rounded-md bg-neonGreen text-arenaBlack font-bold text-sm hover:shadow-glow transition-all flex items-center gap-1.5"
            >
              {ctaText} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 4. Practice Match Venue — larger feature card, styled with a full neon-green gradient-glow border
  return (
    <div className="bg-arenaBlack border-2 border-neonGreen rounded-2xl overflow-hidden shadow-glow-lg hover:scale-[1.01] transition-all flex flex-col md:flex-row col-span-full">
      {/* Image Side */}
      {image && (
        <div className="md:w-1/2 relative min-h-[260px]">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 bg-neonGreen text-arenaBlack font-display text-sm px-3 py-1 rounded-full uppercase tracking-wider">
            Premium Venue Option
          </div>
        </div>
      )}

      {/* Content Side */}
      <div className="md:w-1/2 p-8 flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {getModuleIcon("practice")}
            <h3 className="font-display text-3xl tracking-wide text-white uppercase">{title}</h3>
          </div>
          <p className="text-gray-300 text-base leading-relaxed">{description}</p>
        </div>

        <div className="space-y-4 border-t border-arenaMediumGrey pt-4">
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-300">
            <span className="px-3 py-1 bg-arenaMediumGrey rounded-md border border-neonGreen/30">
              6v6 & 8v8 Matches
            </span>
            <span className="px-3 py-1 bg-arenaMediumGrey rounded-md border border-neonGreen/30">
              Spectator Stands
            </span>
            <span className="px-3 py-1 bg-arenaMediumGrey rounded-md border border-neonGreen/30">
              Electronic Scoreboard
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 block uppercase">Full Arena Rate</span>
              <span className="font-display text-3xl text-neonGreen tabular-nums">{price}</span>
              <span className="text-xs text-gray-400 ml-1">/ {duration}</span>
            </div>
            <Link
              to={`/booking?sport=${slug}`}
              className="px-6 py-3 rounded-lg bg-neonGreen text-arenaBlack font-display text-lg tracking-wider hover:shadow-glow transition-all flex items-center gap-2"
            >
              Book Full Arena <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
