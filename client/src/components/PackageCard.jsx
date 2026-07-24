import React from "react";
import { Check, Star, Crown } from "lucide-react";

const PackageCard = ({
  packageData,
  isSelected = false,
  onSelect,
}) => {
  const { name, price, durationMinutes, features, highlightBadge } = packageData;

  // Pro Tier — White card, black text, thin neon-green border. Entry tier.
  if (name === "Pro") {
    return (
      <div
        onClick={onSelect}
        className={`bg-white text-arenaBlack border-2 rounded-xl p-6 flex flex-col justify-between transition-all cursor-pointer ${
          isSelected
            ? "border-neonGreen shadow-glow ring-2 ring-neonGreen"
            : "border-gray-300 hover:border-neonGreen"
        }`}
      >
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-display text-2xl tracking-wide uppercase">{name} Tier</h3>
            <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 border border-gray-300 rounded-md">
              Entry Tier
            </span>
          </div>

          <div className="mb-6">
            <span className="font-display text-4xl tabular-nums">Rs. {price.toLocaleString()}</span>
            <span className="text-xs text-gray-600 block mt-1">per {durationMinutes} min session</span>
          </div>

          <div className="space-y-2.5 mb-6 border-t border-gray-200 pt-4">
            {features?.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-700">
                <Check size={16} className="text-neonGreen shrink-0 bg-arenaBlack rounded-full p-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onSelect}
          className={`w-full py-3 rounded-lg font-bold text-sm transition-all ${
            isSelected
              ? "bg-neonGreen text-arenaBlack shadow-glow"
              : "bg-arenaBlack text-white hover:bg-neonGreen hover:text-arenaBlack"
          }`}
        >
          {isSelected ? "Selected Tier" : "Select Pro"}
        </button>
      </div>
    );
  }

  // Best Tier — Black card, neon-green border + "Most Popular" badge. Mid tier.
  if (name === "Best") {
    return (
      <div
        onClick={onSelect}
        className={`bg-arenaDarkGrey text-white border-2 rounded-xl p-6 flex flex-col justify-between transition-all cursor-pointer relative ${
          isSelected
            ? "border-neonGreen shadow-glow ring-2 ring-neonGreen"
            : "border-neonGreen/80 hover:border-neonGreen shadow-lg"
        }`}
      >
        <div className="absolute -top-3.5 right-6 bg-neonGreen text-arenaBlack font-display text-xs px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
          <Star size={12} fill="#0D0D0D" />
          Most Popular
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-display text-2xl tracking-wide uppercase text-neonGreen">{name} Tier</h3>
          </div>

          <div className="mb-6">
            <span className="font-display text-4xl text-white tabular-nums">Rs. {price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 block mt-1">per {durationMinutes} min session</span>
          </div>

          <div className="space-y-2.5 mb-6 border-t border-arenaMediumGrey pt-4">
            {features?.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-200">
                <Check size={16} className="text-neonGreen shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onSelect}
          className={`w-full py-3 rounded-lg font-bold text-sm transition-all ${
            isSelected
              ? "bg-neonGreen text-arenaBlack shadow-glow"
              : "bg-neonGreen text-arenaBlack hover:shadow-glow"
          }`}
        >
          {isSelected ? "Selected Tier" : "Select Best"}
        </button>
      </div>
    );
  }

  // VIP Tier — Black card with full glowing neon-green border & "Premium" badge, slightly elevated (scale-105).
  return (
    <div
      onClick={onSelect}
      className={`bg-arenaBlack text-white border-2 border-neonGreen rounded-xl p-6 flex flex-col justify-between transition-all cursor-pointer relative lg:scale-105 shadow-glow-lg ${
        isSelected
          ? "ring-2 ring-neonGreen bg-arenaDarkGrey"
          : "hover:scale-[1.07]"
      }`}
    >
      <div className="absolute -top-3.5 right-6 bg-white text-arenaBlack font-display text-xs px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 border border-neonGreen">
        <Crown size={14} className="text-neonGreen" />
        Premium VIP
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-display text-2xl tracking-wide uppercase text-white">{name} Tier</h3>
        </div>

        <div className="mb-6">
          <span className="font-display text-4xl text-neonGreen tabular-nums">Rs. {price.toLocaleString()}</span>
          <span className="text-xs text-gray-400 block mt-1">per {durationMinutes} min session</span>
        </div>

        <div className="space-y-2.5 mb-6 border-t border-arenaMediumGrey pt-4">
          {features?.map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-100">
              <Check size={16} className="text-neonGreen shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onSelect}
        className={`w-full py-3 rounded-lg font-bold text-sm transition-all ${
          isSelected
            ? "bg-neonGreen text-arenaBlack shadow-glow-lg"
            : "bg-neonGreen text-arenaBlack hover:shadow-glow"
        }`}
      >
        {isSelected ? "Selected Tier" : "Select VIP"}
      </button>
    </div>
  );
};

export default PackageCard;
