import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { Activity, Calendar, CheckCircle2 } from "lucide-react";

const Badminton = () => {
  return (
    <div className="bg-arenaBlack text-white min-h-screen">
      {/* Hero */}
      <div className="relative py-20 bg-white text-arenaBlack border-b border-neonGreen overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen/20 border border-neonGreen rounded-full text-arenaBlack text-xs font-bold uppercase">
              <Activity size={16} /> BWF Standard Matting
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-arenaBlack">
              BADMINTON <span className="text-neonGreen bg-arenaBlack px-2 rounded">COURTS</span>
            </h1>
            <p className="text-gray-800 text-base leading-relaxed font-medium">
              Play singles or doubles on non-marking rubberized court mats with glare-free overhead LED lighting and climate-controlled court temperature.
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=badminton-court"
                className="inline-flex items-center gap-2 px-8 py-4 bg-arenaBlack text-white font-display text-xl uppercase tracking-wider rounded-xl hover:bg-neonGreen hover:text-arenaBlack transition-all"
              >
                <Calendar size={20} /> Book Badminton Court (Rs. 1,800/hr)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-neonGreen shadow-glow">
            <img
              src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop"
              alt="Synthetic Badminton Court"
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
            <h3 className="font-display text-xl uppercase text-white">Shock-Absorbing Underlayment</h3>
            <p className="text-sm text-gray-400">Reduces knee joint stress and provides maximum traction for aggressive jump smashes.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Anti-Glare Lighting System</h3>
            <p className="text-sm text-gray-400">Positioned side-line lighting ensuring high shuttle visibility without blinding eyes on high drops.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Racket & Shuttlecock Rental</h3>
            <p className="text-sm text-gray-400">Yonex carbon-graphite rackets and tournament feather shuttles available on-site.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="badminton"
            title="Badminton Court"
            description="Reserve your BWF court mat in DHA Lahore for singles or doubles play."
            price="Rs. 1,800"
            duration="60 min"
            image="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop"
            slug="badminton-court"
            ctaText="Select Time Slot"
          />
        </div>
      </div>
    </div>
  );
};

export default Badminton;
