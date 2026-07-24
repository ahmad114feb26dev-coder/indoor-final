import React from "react";
import { Shield, Zap, Award, Users, MapPin, Clock } from "lucide-react";

const About = () => {
  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ ABOUT THE ARENA ]</span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white">
            LAHORE'S PREMIER <span className="text-neonGreen">INDOOR SPORTS ARENA</span>
          </h1>
          <p className="text-gray-300 text-base leading-relaxed">
            Founded with a vision to provide year-round, climate-controlled athletic facilities, The Crease Arena brings together professional turf nets, BWF badminton courts, and radar bowling lanes under stadium LED floodlights.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-arenaDarkGrey border border-arenaMediumGrey space-y-3">
            <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center text-neonGreen">
              <Zap size={24} />
            </div>
            <h3 className="font-display text-xl uppercase text-white">Broadcast Floodlights</h3>
            <p className="text-sm text-gray-400">High-lumen glare-free stadium lights for crisp visibility during late-night practice sessions.</p>
          </div>

          <div className="p-6 rounded-2xl bg-arenaDarkGrey border border-arenaMediumGrey space-y-3">
            <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center text-neonGreen">
              <Shield size={24} />
            </div>
            <h3 className="font-display text-xl uppercase text-white">Pro Turf Engineering</h3>
            <p className="text-sm text-gray-400">Custom synthetic turf shock mats designed for natural cricket pitch bounce and traction.</p>
          </div>

          <div className="p-6 rounded-2xl bg-arenaDarkGrey border border-arenaMediumGrey space-y-3">
            <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center text-neonGreen">
              <Award size={24} />
            </div>
            <h3 className="font-display text-xl uppercase text-white">Radar & Video Tech</h3>
            <p className="text-sm text-gray-400">Pitch speed guns and optional high-definition match recording analysis for bowlers and batters.</p>
          </div>

          <div className="p-6 rounded-2xl bg-arenaDarkGrey border border-arenaMediumGrey space-y-3">
            <div className="w-12 h-12 rounded-xl bg-neonGreen/10 border border-neonGreen flex items-center justify-center text-neonGreen">
              <Users size={24} />
            </div>
            <h3 className="font-display text-xl uppercase text-white">Community & Events</h3>
            <p className="text-sm text-gray-400">Host corporate tournaments, tape-ball leagues, and weekend practice matches with spectator seating.</p>
          </div>
        </div>

        {/* Location & Contact Summary */}
        <div className="bg-arenaDarkGrey p-8 rounded-2xl border border-neonGreen/40 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2">
            <h3 className="font-display text-3xl uppercase text-white">VISIT US IN DHA LAHORE</h3>
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <MapPin size={18} className="text-neonGreen shrink-0" />
              Plot 42, Block C2, Phase 5 DHA, Lahore, Punjab, Pakistan
            </p>
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <Clock size={18} className="text-neonGreen shrink-0" />
              Open Daily: 08:00 AM - 12:00 AM (Asia/Karachi Timezone)
            </p>
          </div>

          <a
            href="/booking"
            className="px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider rounded-xl hover:shadow-glow transition-all shrink-0"
          >
            Reserve Court Slot
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
