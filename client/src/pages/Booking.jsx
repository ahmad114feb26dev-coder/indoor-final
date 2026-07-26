import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { sportApi } from "../services/sportApi";
import { packageApi } from "../services/packageApi";
import { slotApi } from "../services/slotApi";
import { bookingApi } from "../services/bookingApi";
import { useAuth } from "../context/AuthContext";
import PackageCard from "../components/PackageCard";
import SlotPicker from "../components/SlotPicker";
import AuthModal from "../components/AuthModal";
import { Calendar, CheckCircle2, ArrowRight, Trophy } from "lucide-react";
import { toast } from "react-toastify";

const getYMD = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const defaultFallbackSports = [
  {
    _id: "default-cricket",
    name: "Cricket Nets",
    slug: "cricket-nets",
    description: "High-density synthetic cricket turf nets with automated bowling machines.",
    slotDurationMinutes: 60,
  },
  {
    _id: "default-badminton",
    name: "Badminton Court",
    slug: "badminton-court",
    description: "BWF-standard synthetic rubberized courts with anti-glare overhead lighting.",
    slotDurationMinutes: 60,
  },
  {
    _id: "default-bowling",
    name: "Bowling Net",
    slug: "bowling-net",
    description: "Dedicated fast-bowling & spin-bowling lanes equipped with digital radar speed sensors.",
    slotDurationMinutes: 60,
  },
  {
    _id: "default-practice",
    name: "Practice Match Venue",
    slug: "practice-match-venue",
    description: "Full indoor arena booking for 6v6 or 8v8 tape-ball & leather-ball practice matches.",
    slotDurationMinutes: 120,
  },
];

const Booking = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Selected state
  const [sports, setSports] = useState(defaultFallbackSports);
  const [selectedSport, setSelectedSport] = useState(null);
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedDate, setSelectedDate] = useState(getYMD());
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [playersCount, setPlayersCount] = useState(1);
  const [notes, setNotes] = useState("");

  // Loading & Modal states
  const [loadingSports, setLoadingSports] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Initial fetch sports
  useEffect(() => {
    const fetchSports = async () => {
      try {
        const res = await sportApi.getSports();
        if (res.success && res.data.length > 0) {
          setSports(res.data);
        }
      } catch (err) {
        console.error("Error fetching sports:", err);
      } finally {
        setLoadingSports(false);
      }
    };
    fetchSports();
  }, []);

  // Sync selectedSport dynamically whenever searchParams URL query or sports list updates
  useEffect(() => {
    const rawParam = (searchParams.get("sport") || "").toLowerCase().trim();
    if (sports.length > 0) {
      if (rawParam) {
        const matched = sports.find(
          (s) =>
            s.slug.toLowerCase() === rawParam ||
            s.slug.toLowerCase().includes(rawParam) ||
            rawParam.includes(s.slug.toLowerCase()) ||
            s.name.toLowerCase().includes(rawParam)
        );
        if (matched) {
          setSelectedSport(matched);
          return;
        }
      }
      // If no parameter matched or empty, default to first sport
      setSelectedSport((prev) => (prev && sports.some((s) => s._id === prev._id) ? prev : sports[0]));
    }
  }, [searchParams, sports]);

  // Fetch packages when selected sport changes
  useEffect(() => {
    if (!selectedSport) return;
    const fetchPackages = async () => {
      try {
        const res = await packageApi.getPackages(selectedSport.slug);
        if (res.success && res.data.length > 0) {
          setPackages(res.data);
          const defaultPkg = res.data.find((p) => p.name === "Best") || res.data[0];
          setSelectedPackage(defaultPkg);
        }
      } catch (err) {
        toast.error("Failed to load sport packages");
      }
    };
    fetchPackages();
    setSelectedSlot(null);
  }, [selectedSport]);

  // Fetch available slots when sport or date changes
  useEffect(() => {
    if (!selectedSport || !selectedDate) return;
    const fetchSlots = async () => {
      setLoadingSlots(true);
      try {
        const res = await slotApi.getAvailableSlots(selectedSport.slug, selectedDate);
        if (res.success) {
          setSlots(res.data);
        }
      } catch (err) {
        console.error("Error loading time slots:", err);
      } finally {
        setLoadingSlots(false);
      }
    };
    fetchSlots();
    setSelectedSlot(null);
  }, [selectedSport, selectedDate]);

  const handleSportSelect = (sport) => {
    setSelectedSport(sport);
    setSearchParams({ sport: sport.slug });
  };

  const handleConfirmBooking = async () => {
    if (!selectedSport || !selectedPackage || !selectedSlot) {
      toast.warning("Please select a sport, package tier, and available time slot.");
      return;
    }

    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setSubmittingBooking(true);
    try {
      const res = await bookingApi.createBooking({
        sportId: selectedSport._id,
        packageId: selectedPackage._id,
        slotId: selectedSlot._id,
        playersCount,
        notes,
      });

      if (res.success) {
        toast.success("Booking confirmed! Pay at venue.");
        navigate("/account");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed. Slot may no longer be available.");
      const refreshRes = await slotApi.getAvailableSlots(selectedSport.slug, selectedDate);
      if (refreshRes.success) setSlots(refreshRes.data);
      setSelectedSlot(null);
    } finally {
      setSubmittingBooking(false);
    }
  };

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Title */}
        <div className="text-center space-y-3">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ BOOKING PLATFORM ]</span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white font-black">
            RESERVE YOUR <span className="text-neonGreen drop-shadow-glow">TIME SLOT</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Select your preferred sport, package tier, date, and floodlit slot. Lock in your session with zero upfront booking fees.
          </p>
        </div>

        {/* STEP 1: SPORT ARENA SELECTION CARDS */}
        <div className="space-y-4">
          <h2 className="font-display text-xl uppercase tracking-wide text-white flex items-center gap-2 font-bold">
            <span className="w-7 h-7 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center justify-center shadow-glow">
              1
            </span>
            SELECT SPORT ARENA
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sports.map((sport, idx) => {
              const isSelected = selectedSport && selectedSport.slug === sport.slug;

              return (
                <div
                  key={sport._id || idx}
                  onClick={() => handleSportSelect(sport)}
                  className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 shadow-xl group ${
                    isSelected
                      ? "bg-arenaDarkGrey border-neonGreen shadow-glow scale-[1.02]"
                      : "bg-arenaDarkGrey/90 border-arenaMediumGrey hover:border-neonGreen/60 hover:-translate-y-1"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-arenaBlack text-neonGreen border border-arenaMediumGrey uppercase">
                      {sport.slotDurationMinutes || 60} MINS / SLOT
                    </span>

                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-neonGreen text-arenaBlack flex items-center justify-center shadow-glow">
                        <CheckCircle2 size={16} />
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-left">
                    <h3
                      className={`font-display text-2xl uppercase font-black tracking-wide transition-colors ${
                        isSelected ? "text-neonGreen drop-shadow-glow" : "text-white group-hover:text-neonGreen"
                      }`}
                    >
                      {sport.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-body leading-relaxed">
                      {sport.description || "State-of-the-art turf, stadium-grade floodlights, and automated slot scheduling."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 2: PRICING PACKAGE TIERS */}
        <div className="space-y-4">
          <h2 className="font-display text-xl uppercase tracking-wide text-white flex items-center gap-2 font-bold">
            <span className="w-7 h-7 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center justify-center shadow-glow">
              2
            </span>
            Choose Package Tier ({selectedSport?.name})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {packages.map((pkg) => (
              <PackageCard
                key={pkg._id}
                packageData={pkg}
                isSelected={selectedPackage && selectedPackage._id === pkg._id}
                onSelect={() => setSelectedPackage(pkg)}
              />
            ))}
          </div>
        </div>

        {/* STEP 3: DATE & TIME SLOT PICKER */}
        <div className="space-y-4 bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey shadow-xl">
          <h2 className="font-display text-xl uppercase tracking-wide text-white flex items-center gap-2 mb-4 font-bold">
            <span className="w-7 h-7 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center justify-center shadow-glow">
              3
            </span>
            Select Date & Available Slot
          </h2>

          <SlotPicker
            sportSlug={selectedSport?.slug}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            slots={slots}
            selectedSlot={selectedSlot}
            onSelectSlot={setSelectedSlot}
            loading={loadingSlots}
          />
        </div>

        {/* STEP 4: BOOKING SUMMARY & CONFIRMATION BAND */}
        {selectedSport && selectedPackage && selectedSlot && (
          <div className="bg-arenaDarkGrey border-2 border-neonGreen rounded-2xl p-6 md:p-8 space-y-6 shadow-glow-lg animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-arenaMediumGrey pb-6 gap-4">
              <div>
                <span className="text-xs text-neonGreen font-mono uppercase font-bold tracking-wider">
                  BOOKING CONFIRMATION SUMMARY
                </span>
                <h3 className="font-display text-3xl uppercase font-black text-white">
                  {selectedSport.name} - <span className="text-neonGreen">{selectedPackage.name} TIER</span>
                </h3>
              </div>

              <div className="text-right">
                <span className="text-xs text-gray-400 block font-mono">TOTAL DUE AT ARENA:</span>
                <span className="font-display text-4xl font-black text-neonGreen drop-shadow-glow">
                  Rs. {selectedPackage.price.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey">
                <span className="text-gray-400 block">SELECTED DATE:</span>
                <strong className="text-white text-sm">{selectedDate}</strong>
              </div>
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey">
                <span className="text-gray-400 block">TIME SLOT:</span>
                <strong className="text-neonGreen text-sm">
                  {selectedSlot.startTime} - {selectedSlot.endTime}
                </strong>
              </div>
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey">
                <span className="text-gray-400 block">PAYMENT MODE:</span>
                <strong className="text-white text-sm">Pay Cash at Venue Desk</strong>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleConfirmBooking}
                disabled={submittingBooking}
                className="w-full sm:w-auto px-10 py-4 bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider font-extrabold rounded-full hover:shadow-glow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
              >
                {submittingBooking ? "Locking Slot..." : "Confirm & Lock Slot"} <ArrowRight size={22} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
          handleConfirmBooking();
        }}
      />
    </div>
  );
};

export default Booking;
