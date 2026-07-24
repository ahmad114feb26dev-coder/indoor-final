import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { CircleDot, Shield, Zap, Award, Calendar, CheckCircle2 } from "lucide-react";

const Cricket = () => {
  return (
    <div className="bg-arenaBlack text-white min-h-screen">
      {/* Hero */}
      <div className="relative py-20 bg-arenaDarkGrey border-b border-arenaMediumGrey overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen/10 border border-neonGreen/40 rounded-full text-neonGreen text-xs font-semibold uppercase">
              <CircleDot size={16} /> Professional Cricket Nets
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white">
              INDOOR <span className="text-neonGreen">CRICKET TURF</span> NETS
            </h1>
            <p className="text-gray-300 text-base leading-relaxed">
              Train on high-density synthetic grass turf lanes equipped with automated ball projection machines, digital speed feedback, and crisp LED floodlights.
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=cricket-nets"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider rounded-xl hover:shadow-glow transition-all"
              >
                <Calendar size={20} /> Book Cricket Slot (Rs. 2,500/hr)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-arenaMediumGrey shadow-glow">
            <img
              src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop"
              alt="Indoor Cricket Turf Net"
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
            <h3 className="font-display text-xl uppercase text-white">Automated Bowling Machine</h3>
            <p className="text-sm text-gray-400">Speeds up to 140 km/h with customizable inswing, outswing, and spin trajectories.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">High-Bounce Turf Matting</h3>
            <p className="text-sm text-gray-400">Engineered surface that mirrors natural clay pitch bounce and pace delivery.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Seam Mesh Netting</h3>
            <p className="text-sm text-gray-400">Heavy-duty safety nets designed for both hard leather-ball and tape-ball cricket.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <div className="max-w-md mx-auto">
          <Card
            variant="cricket"
            title="Cricket Nets"
            description="Book your 60-minute automated net session under floodlights in DHA Lahore."
            price="Rs. 2,500"
            duration="60 min"
            image="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop"
            slug="cricket-nets"
            ctaText="Select Time Slot"
          />
        </div>
      </div>
    </div>
  );
};

export default Cricket;
