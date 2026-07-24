import React from "react";
import { Link } from "react-router-dom"; // wait, react-router-dom!
import Card from "../components/Card";
import { Trophy, Calendar, CheckCircle2 } from "lucide-react";

const PracticeVenue = () => {
  return (
    <div className="bg-arenaBlack text-white min-h-screen">
      {/* Hero */}
      <div className="relative py-20 bg-arenaBlack border-2 border-neonGreen shadow-glow-lg overflow-hidden my-8 max-w-7xl mx-auto rounded-3xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neonGreen text-arenaBlack rounded-full text-xs font-display uppercase tracking-wider">
              <Trophy size={16} /> Premium Arena Venue Booking
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wider text-white">
              PRACTICE MATCH <span className="text-neonGreen">FULL VENUE</span>
            </h1>
            <p className="text-gray-300 text-base leading-relaxed">
              Book the entire indoor arena for 6v6 or 8v8 tape-ball & leather-ball practice matches. Includes spectator seating gallery, digital scoreboard, and match umpire.
            </p>
            <div className="pt-2">
              <Link
                to="/booking?sport=practice-match-venue"
                className="inline-flex items-center gap-2 px-8 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider rounded-xl hover:shadow-glow transition-all"
              >
                <Calendar size={20} /> Book Full Venue (Rs. 7,500 / 2 hrs)
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-neonGreen shadow-glow">
            <img
              src="https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop"
              alt="Practice Match Venue Pitch"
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
            <h3 className="font-display text-xl uppercase text-white">Full Arena Enclosure</h3>
            <p className="text-sm text-gray-400">Exclusive access to the full pitch boundaries, high ceiling clearances, and team benches.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Electronic LED Scoreboard</h3>
            <p className="text-sm text-gray-400">Live score display showing runs, overs, wickets, and run-rate during team matches.</p>
          </div>
          <div className="p-6 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey space-y-3">
            <CheckCircle2 className="text-neonGreen" size={24} />
            <h3 className="font-display text-xl uppercase text-white">Match Umpire Provided</h3>
            <p className="text-sm text-gray-400">Certified arena umpire available upon request to oversee match rules and scoring.</p>
          </div>
        </div>

        {/* Module Card Preview */}
        <Card
          variant="practice"
          title="Practice Match Venue"
          description="Full arena booking for 6v6 or 8v8 tape-ball & leather-ball practice matches. High ceilings, electronic scoreboard, and spectator seating."
          price="Rs. 7,500"
          duration="120 min arena"
          image="https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop"
          slug="practice-match-venue"
          ctaText="Book Arena Now"
        />
      </div>
    </div>
  );
};

export default PracticeVenue;
