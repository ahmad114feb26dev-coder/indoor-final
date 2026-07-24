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
import { Calendar, CheckCircle2, ArrowRight, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";

const getYMD = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const Booking = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Selected state
  const [sports, setSports] = useState([]);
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
          const initialSportSlug = searchParams.get("sport") || res.data[0].slug;
          const matched = res.data.find((s) => s.slug === initialSportSlug) || res.data[0];
          setSelectedSport(matched);
        }
      } catch (err) {
        toast.error("Failed to load sports modules");
      } finally {
        setLoadingSports(false);
      }
    };
    fetchSports();
  }, [searchParams]);

  // Fetch packages when selected sport changes
  useEffect(() => {
    if (!selectedSport) return;
    const fetchPackages = async () => {
      try {
        const res = await packageApi.getPackages(selectedSport.slug);
        if (res.success && res.data.length > 0) {
          setPackages(res.data);
          // Default select 'Best' or first package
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
        toast.error("Failed to load time slots");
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
      // Refresh slots
      const refreshRes = await slotApi.getAvailableSlots(selectedSport.slug, selectedDate);
      if (refreshRes.success) setSlots(refreshRes.data);
      setSelectedSlot(null);
    } finally {
      setSubmittingBooking(false);
    }
  };

  if (loadingSports) {
    return (
      <div className="min-h-screen bg-arenaBlack flex items-center justify-center text-neonGreen font-display text-2xl">
        Loading Arena Booking Engine...
      </div>
    );
  }

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Title */}
        <div className="text-center space-y-3">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ BOOKING PLATFORM ]</span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white">
            RESERVE YOUR <span className="text-neonGreen">TIME SLOT</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Select your preferred sport, package tier, date, and floodlit slot. Lock in your session with zero upfront booking fees.
          </p>
        </div>

        {/* STEP 1: SPORT MODULE TABS */}
        <div className="space-y-4">
          <h2 className="font-display text-xl uppercase tracking-wide text-gray-300 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center justify-center">1</span>
            Select Sport Arena
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sports.map((sport) => {
              const isSelected = selectedSport && selectedSport._id === sport._id;
              return (
                <button
                  key={sport._id}
                  onClick={() => handleSportSelect(sport)}
                  className={`p-4 rounded-xl border-2 font-display text-lg tracking-wider uppercase transition-all flex flex-col items-center gap-2 ${
                    isSelected
                      ? "bg-neonGreen text-arenaBlack border-neonGreen shadow-glow scale-105"
                      : "bg-arenaDarkGrey text-gray-300 border-arenaMediumGrey hover:border-neonGreen/60"
                  }`}
                >
                  <span>{sport.name}</span>
                  <span className="text-xs font-mono font-normal">
                    {sport.slotDurationMinutes} mins / slot
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 2: PRICING PACKAGE TIERS */}
        <div className="space-y-4">
          <h2 className="font-display text-xl uppercase tracking-wide text-gray-300 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center justify-center">2</span>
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
        <div className="space-y-4 bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey">
          <h2 className="font-display text-xl uppercase tracking-wide text-gray-300 flex items-center gap-2 mb-4">
            <span className="w-6 h-6 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center justify-center">3</span>
            Select Date & Available Slot
          </h2>

          <SlotPicker
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            slots={slots}
            selectedSlot={selectedSlot}
            onSelectSlot={setSelectedSlot}
            loading={loadingSlots}
          />
        </div>

        {/* STEP 4: BOOKING SUMMARY & CONFIRMATION BAR */}
        {selectedSport && selectedPackage && selectedSlot && (
          <div className="bg-arenaBlack border-2 border-neonGreen rounded-2xl p-8 shadow-glow-lg space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-arenaMediumGrey pb-6">
              <div>
                <span className="text-xs text-neonGreen font-mono uppercase tracking-widest block mb-1">
                  [ BOOKING SUMMARY ]
                </span>
                <h3 className="font-display text-3xl tracking-wide uppercase text-white">
                  {selectedSport.name} — {selectedPackage.name} Tier
                </h3>
                <p className="text-sm text-gray-300 mt-1">
                  Date: <span className="font-semibold text-white">{selectedDate}</span> | Time:{" "}
                  <span className="font-semibold text-neonGreen font-mono">{selectedSlot.startTime} - {selectedSlot.endTime}</span>
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-gray-400 block uppercase">Total Payable at Venue</span>
                <span className="font-display text-4xl text-neonGreen tabular-nums">
                  Rs. {selectedPackage.price.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Optional Player count */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Number of Players (Optional)</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={playersCount}
                  onChange={(e) => setPlayersCount(parseInt(e.target.value) || 1)}
                  className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg px-4 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Special Notes / Requests</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Left-handed batsman bowling machine setting"
                  className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg px-4 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <AlertCircle size={16} className="text-neonGreen shrink-0" />
                <span>No online payment needed today. Payment is collected at the venue upon arrival.</span>
              </div>

              <button
                onClick={handleConfirmBooking}
                disabled={submittingBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neonGreen text-arenaBlack font-display text-xl uppercase tracking-wider hover:shadow-glow transition-all flex items-center justify-center gap-2"
              >
                {submittingBooking ? (
                  <>
                    <RefreshCw className="animate-spin" size={20} /> Locking Slot...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={22} /> Confirm Booking Now
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Auth Modal Triggered if User is Not Logged In */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleConfirmBooking}
      />
    </div>
  );
};

export default Booking;
