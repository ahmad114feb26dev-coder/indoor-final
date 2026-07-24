import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { Target, Calendar, CheckCircle2 } from "lucide-react";

const BowlingNet = () => {
  return (
    <div className="bg-arenaBlack text-white min-h-screen">
      {/* Hero */}
      <div className="relative py-20 bg-arenaDarkGrey border-l-4 border-l-neonGreen border-b border-arenaMediumGrey overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen/10 border border-neonGreen/40 rounded-full text-neonGreen text-xs font-semibold uppercase">
              <Target size={16} /> Radar Tracked Bowling Lanes
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white">
              BOWLING <span className="text-neonGreen">RADAR LANES</span>
            </h1>
            <p className="text-gray-300 text-base leading-relaxed">
              Fine-tune your bowling speed, seam position, and pitch mark consistency with precision digital speed gun tracking and target zone mats.
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=bowling-net"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider rounded-xl hover:shadow-glow transition-all"
              >
                <Calendar size={20} /> Book Bowling Lane (Rs. 2,000/hr)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-arenaMediumGrey shadow-glow">
            <img
              src="https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop"
              alt="Fast Bowling Lane"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Stalker Pitch Radar Gun</h3>
            <p className="text-sm text-gray-400">Displays real-time bowling velocity in km/h on a scoreboard display at the end of every run-up.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Target Zone Pitching Grid</h3>
            <p className="text-sm text-gray-400">High-visibility target lines for practicing good length, yorkers, and bouncers.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Extended Run-Up Strip</h3>
            <p className="text-sm text-gray-400">Full 25-meter approach run-up area for fast bowlers to build full momentum.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="bowling"
            title="Bowling Net"
            description="Book your dedicated fast-bowling lane with digital radar velocity tracking."
            price="Rs. 2,000"
            duration="60 min"
            image="https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop"
            slug="bowling-net"
            ctaText="Select Time Slot"
          />
        </div>
      </div>
    </div>
  );
};

export default BowlingNet;
