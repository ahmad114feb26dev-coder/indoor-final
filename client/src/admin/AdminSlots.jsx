import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { sportApi } from "../services/sportApi";
import { Clock, Plus, Lock, Unlock, Trash2, Calendar, Layers, Trash } from "lucide-react";
import { toast } from "react-toastify";

const getYMD = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const defaultSportsList = [
  { _id: "cricket-nets-id", name: "Cricket Nets", slug: "cricket-nets" },
  { _id: "badminton-court-id", name: "Badminton Court", slug: "badminton-court" },
  { _id: "bowling-net-id", name: "Bowling Net", slug: "bowling-net" },
  { _id: "practice-venue-id", name: "Practice Match Venue", slug: "practice-match-venue" },
];

const AdminSlots = () => {
  const [slots, setSlots] = useState([]);
  const [sports, setSports] = useState(defaultSportsList);
  const [loading, setLoading] = useState(true);

  // Filters (Default: "All Sports")
  const [selectedSport, setSelectedSport] = useState("");
  const [selectedDate, setSelectedDate] = useState(getYMD());

  // Bulk Generator Modal State
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkSportId, setBulkSportId] = useState("");
  const [bulkStartDate, setBulkStartDate] = useState(getYMD());
  const [bulkDays, setBulkDays] = useState(14);
  const [bulkOpenTime, setBulkOpenTime] = useState("08:00");
  const [bulkCloseTime, setBulkCloseTime] = useState("23:00");
  const [bulkSlotDuration, setBulkSlotDuration] = useState(60);
  const [generating, setGenerating] = useState(false);

  // Single Slot Modal State
  const [showSingleModal, setShowSingleModal] = useState(false);
  const [singleSportId, setSingleSportId] = useState("");
  const [singleDate, setSingleDate] = useState(getYMD());
  const [singleStartTime, setSingleStartTime] = useState("14:00");
  const [singleEndTime, setSingleEndTime] = useState("15:00");
  const [savingSingle, setSavingSingle] = useState(false);

  useEffect(() => {
    fetchSports();
  }, []);

  useEffect(() => {
    fetchSlots();
  }, [selectedSport, selectedDate]);

  const fetchSports = async () => {
    try {
      const res = await sportApi.getSports();
      if (res.success && res.data.length > 0) {
        setSports(res.data);
        setBulkSportId((prev) => prev || res.data[0]._id);
        setSingleSportId((prev) => prev || res.data[0]._id);
      }
    } catch (err) {
      console.error("Error fetching sports:", err);
    }
  };

  const fetchSlots = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getSlots({ sport: selectedSport, date: selectedDate });
      if (res.success) {
        setSlots(res.data);
      }
    } catch (err) {
      toast.error("Failed to load slots");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBlock = async (slotId) => {
    try {
      const res = await adminApi.toggleBlockSlot(slotId);
      if (res.success) {
        toast.info(res.message);
        fetchSlots();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to toggle slot state");
    }
  };

  const handleDeleteSlot = async (slotId) => {
    if (!window.confirm("Are you sure you want to remove this time slot?")) return;
    try {
      const res = await adminApi.deleteSlot(slotId);
      if (res.success) {
        toast.success(res.message);
        fetchSlots();
      }
    } catch (err) {
      toast.error("Failed to delete slot");
    }
  };

  const handleClearUnbooked = async () => {
    if (!window.confirm(`Are you sure you want to delete ALL unbooked slots for ${selectedDate}?`)) return;
    try {
      const res = await adminApi.clearUnbookedSlots({ date: selectedDate });
      if (res.success) {
        toast.success(res.message);
        fetchSlots();
      }
    } catch (err) {
      toast.error("Failed to clear slots");
    }
  };

  const handleBulkGenerateSubmit = async (e) => {
    e.preventDefault();
    const targetSport = sports.find((s) => s._id === bulkSportId) || sports[0];
    if (!targetSport) {
      toast.error("Please select a valid sport module");
      return;
    }

    setGenerating(true);
    try {
      const res = await adminApi.bulkGenerateSlots({
        sportId: targetSport._id,
        startDate: bulkStartDate,
        daysCount: parseInt(bulkDays) || 14,
        openTime: bulkOpenTime,
        closeTime: bulkCloseTime,
        slotDurationMinutes: parseInt(bulkSlotDuration) || 60,
      });

      if (res.success) {
        toast.success(res.message);
        setShowBulkModal(false);
        fetchSlots();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to generate slots");
    } finally {
      setGenerating(false);
    }
  };

  const handleSingleSlotSubmit = async (e) => {
    e.preventDefault();
    const targetSport = sports.find((s) => s._id === singleSportId) || sports[0];
    if (!targetSport || !singleDate || !singleStartTime || !singleEndTime) {
      toast.warning("Please fill all required slot fields");
      return;
    }

    setSavingSingle(true);
    try {
      const res = await adminApi.createSingleSlot({
        sportId: targetSport._id,
        date: singleDate,
        startTime: singleStartTime,
        endTime: singleEndTime,
      });

      if (res.success) {
        toast.success(res.message);
        setShowSingleModal(false);
        setSelectedDate(singleDate);
        fetchSlots();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create slot");
    } finally {
      setSavingSingle(false);
    }
  };

  const displaySportsList = sports.length > 0 ? sports : defaultSportsList;

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ ARENA TIMETABLE ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            SLOT & SCHEDULE <span className="text-neonGreen">MANAGER</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setSingleSportId(displaySportsList[0]._id);
              setShowSingleModal(true);
            }}
            className="px-4 py-2.5 bg-arenaDarkGrey border border-neonGreen text-neonGreen font-bold text-xs rounded-xl hover:bg-neonGreen hover:text-arenaBlack transition-all flex items-center gap-2 shadow-glow"
          >
            <Plus size={16} /> Add Single Custom Slot
          </button>
          <button
            onClick={() => {
              setBulkSportId(displaySportsList[0]._id);
              setShowBulkModal(true);
            }}
            className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-xs rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
          >
            <Layers size={16} /> Bulk Generate Slots
          </button>
        </div>
      </div>

      {/* Filter Controls with ALL SPORTS default + 4 Categories */}
      <div className="bg-arenaDarkGrey p-4 rounded-xl border border-arenaMediumGrey flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-[10px] uppercase text-neonGreen font-mono font-bold mb-1">
              Sport Module:
            </label>
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="bg-arenaBlack border border-neonGreen text-xs text-white font-bold rounded-lg px-4 py-2 focus:border-neonGreen focus:outline-none shadow-glow cursor-pointer"
            >
              <option value="">All Sports</option>
              {displaySportsList.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-gray-400 font-mono mb-1">Target Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-arenaBlack border border-arenaMediumGrey text-xs text-white rounded-lg px-3 py-2 focus:border-neonGreen focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400 font-mono">
            Total Slots: <strong className="text-neonGreen">{slots.length}</strong>
          </span>

          <button
            onClick={handleClearUnbooked}
            className="px-3 py-2 bg-red-950/40 border border-red-800/60 text-red-400 text-xs font-semibold rounded-lg hover:bg-red-600 hover:text-white transition-all flex items-center gap-1.5"
          >
            <Trash size={14} /> Clear Unbooked Slots
          </button>
        </div>
      </div>

      {/* Slots Grid Display */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Arena Timetable...
        </div>
      ) : slots.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400 space-y-3">
          <p>No time slots found for {selectedDate}.</p>
          <button
            onClick={() => setShowBulkModal(true)}
            className="px-4 py-2 bg-neonGreen text-arenaBlack font-bold text-xs rounded-lg shadow-glow"
          >
            Bulk Generate Slots Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {slots.map((slot) => {
            const isBooked = slot.isBooked;
            const isBlocked = slot.isBlocked;
            const sportName = slot.sport?.name || "Cricket Nets";

            return (
              <div
                key={slot._id}
                className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                  isBooked
                    ? "bg-red-950/20 border-red-800/60 text-red-300"
                    : isBlocked
                    ? "bg-yellow-950/20 border-yellow-800/60 text-yellow-300"
                    : "bg-arenaDarkGrey border-neonGreen/80 text-white hover:border-neonGreen hover:shadow-glow"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-arenaBlack/60 border border-arenaMediumGrey text-gray-300">
                      {sportName}
                    </span>
                  </div>

                  <div className="font-mono text-sm font-bold tracking-wider">
                    {slot.startTime} - {slot.endTime}
                  </div>

                  <div className="text-[10px] uppercase font-bold font-mono">
                    {isBooked ? (
                      <span className="text-red-400">● BOOKED</span>
                    ) : isBlocked ? (
                      <span className="text-yellow-400">🔒 BLOCKED</span>
                    ) : (
                      <span className="text-neonGreen">AVAILABLE</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {!isBooked && (
                    <button
                      onClick={() => handleToggleBlock(slot._id)}
                      className={`p-2 rounded-lg border transition-all ${
                        isBlocked
                          ? "bg-yellow-900/40 text-yellow-300 border-yellow-700"
                          : "bg-arenaBlack text-gray-400 border-arenaMediumGrey hover:text-white"
                      }`}
                      title={isBlocked ? "Unblock Slot" : "Block Slot"}
                    >
                      {isBlocked ? <Unlock size={14} /> : <Lock size={14} />}
                    </button>
                  )}

                  {!isBooked && (
                    <button
                      onClick={() => handleDeleteSlot(slot._id)}
                      className="p-2 bg-arenaBlack border border-red-900/60 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                      title="Delete Slot"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bulk Generator Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 space-y-4 relative shadow-glow-lg">
            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <Layers className="text-neonGreen" size={22} />
              Bulk Generate Timetable Slots
            </h3>

            <form onSubmit={handleBulkGenerateSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Target Sport Arena Module *</label>
                <select
                  value={bulkSportId}
                  onChange={(e) => setBulkSportId(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  {displaySportsList.map((s) => (
                    <option key={s._id || s.slug} value={s._id || s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={bulkStartDate}
                    onChange={(e) => setBulkStartDate(e.target.value)}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Generate Days Count</label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={bulkDays}
                    onChange={(e) => setBulkDays(e.target.value)}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Open Time</label>
                  <input
                    type="text"
                    value={bulkOpenTime}
                    onChange={(e) => setBulkOpenTime(e.target.value)}
                    placeholder="08:00"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-2 py-2 text-white text-center font-mono"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Close Time</label>
                  <input
                    type="text"
                    value={bulkCloseTime}
                    onChange={(e) => setBulkCloseTime(e.target.value)}
                    placeholder="23:00"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-2 py-2 text-white text-center font-mono"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Slot Mins</label>
                  <input
                    type="number"
                    value={bulkSlotDuration}
                    onChange={(e) => setBulkSlotDuration(e.target.value)}
                    placeholder="60"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-2 py-2 text-white text-center font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-arenaMediumGrey">
                <button
                  type="button"
                  onClick={() => setShowBulkModal(false)}
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={generating}
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow disabled:opacity-50"
                >
                  {generating ? "Generating..." : "Generate Timetable"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Single Slot Modal */}
      {showSingleModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 space-y-4 relative shadow-glow-lg">
            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <Plus className="text-neonGreen" size={22} />
              Add Single Custom Slot
            </h3>

            <form onSubmit={handleSingleSlotSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Target Sport Arena Module *</label>
                <select
                  value={singleSportId}
                  onChange={(e) => setSingleSportId(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  {displaySportsList.map((s) => (
                    <option key={s._id || s.slug} value={s._id || s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Target Date *</label>
                <input
                  type="date"
                  required
                  value={singleDate}
                  onChange={(e) => setSingleDate(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Start Time (HH:MM)</label>
                  <input
                    type="text"
                    required
                    value={singleStartTime}
                    onChange={(e) => setSingleStartTime(e.target.value)}
                    placeholder="14:00"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">End Time (HH:MM)</label>
                  <input
                    type="text"
                    required
                    value={singleEndTime}
                    onChange={(e) => setSingleEndTime(e.target.value)}
                    placeholder="15:00"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-arenaMediumGrey">
                <button
                  type="button"
                  onClick={() => setShowSingleModal(false)}
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingSingle}
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow disabled:opacity-50"
                >
                  {savingSingle ? "Saving..." : "Create Custom Slot"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSlots;
