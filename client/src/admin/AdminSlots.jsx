import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { sportApi } from "../services/sportApi";
import { Clock, Plus, Lock, Unlock, Trash2, Calendar, ShieldAlert } from "lucide-react";
import { toast } from "react-toastify";

const AdminSlots = () => {
  const [slots, setSlots] = useState([]);
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedSport, setSelectedSport] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  // Bulk Generator State
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkSportId, setBulkSportId] = useState("");
  const [bulkStartDate, setBulkStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [bulkDays, setBulkDays] = useState(14);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchSports();
  }, []);

  useEffect(() => {
    fetchSlots();
  }, [selectedSport, selectedDate]);

  const fetchSports = async () => {
    const res = await sportApi.getSports();
    if (res.success) {
      setSports(res.data);
      if (res.data.length > 0 && !selectedSport) {
        setSelectedSport(res.data[0].slug);
        setBulkSportId(res.data[0]._id);
      }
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
    if (!window.confirm("Are you sure you want to delete this slot?")) return;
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

  const handleBulkGenerate = async (e) => {
    e.preventDefault();
    if (!bulkSportId || !bulkStartDate) {
      toast.warning("Please select a sport and start date");
      return;
    }

    setGenerating(true);
    try {
      const res = await adminApi.bulkGenerateSlots({
        sportId: bulkSportId,
        startDate: bulkStartDate,
        daysCount: parseInt(bulkDays) || 14,
      });

      if (res.success) {
        toast.success(res.message);
        setShowBulkModal(false);
        fetchSlots();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Slot generation failed");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ ARENA TIMETABLE ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            SLOT & SCHEDULE <span className="text-neonGreen">MANAGER</span>
          </h1>
        </div>

        <button
          onClick={() => setShowBulkModal(true)}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Bulk Generate 14-Day Slots
        </button>
      </div>

      {/* Filter Controls */}
      <div className="bg-arenaDarkGrey p-4 rounded-xl border border-arenaMediumGrey flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <label className="block text-[10px] uppercase text-gray-400 font-mono mb-1">Sport Module</label>
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="bg-arenaBlack border border-arenaMediumGrey text-xs text-white rounded-lg px-3 py-2 focus:border-neonGreen focus:outline-none"
            >
              {sports.map((s) => (
                <option key={s.slug} value={s.slug}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-gray-400 font-mono mb-1">Target Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-arenaBlack border border-arenaMediumGrey text-xs text-white rounded-lg px-3 py-2 focus:border-neonGreen focus:outline-none"
            />
          </div>
        </div>

        <div className="text-xs text-gray-400 font-mono">
          Showing <span className="text-neonGreen font-bold">{slots.length}</span> slots for {selectedDate}
        </div>
      </div>

      {/* Slots Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Schedule Grid...
        </div>
      ) : slots.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey space-y-3">
          <p className="text-gray-300">No time slots generated for {selectedDate}.</p>
          <button
            onClick={() => setShowBulkModal(true)}
            className="px-4 py-2 bg-neonGreen text-arenaBlack font-bold text-xs rounded-lg"
          >
            Run Bulk Generator Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {slots.map((slot) => {
            return (
              <div
                key={slot._id}
                className={`p-4 rounded-xl border flex justify-between items-center transition-all ${
                  slot.isBlocked
                    ? "bg-red-950/30 border-red-800 text-red-300"
                    : slot.isBooked
                    ? "bg-arenaMediumGrey/50 border-gray-700 text-gray-400"
                    : "bg-arenaDarkGrey border-neonGreen/60 text-white"
                }`}
              >
                <div>
                  <div className="font-mono text-base font-bold tabular-nums">
                    {slot.startTime} - {slot.endTime}
                  </div>
                  <span className="text-[10px] font-sans block uppercase">
                    {slot.isBlocked
                      ? "Blocked (Maintenance)"
                      : slot.isBooked
                      ? "Booked by Player"
                      : "Available"}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleToggleBlock(slot._id)}
                    disabled={slot.isBooked}
                    className={`p-1.5 rounded transition-all ${
                      slot.isBlocked
                        ? "bg-neonGreen/20 text-neonGreen hover:bg-neonGreen hover:text-arenaBlack"
                        : "bg-arenaBlack text-gray-400 hover:text-white"
                    } ${slot.isBooked ? "opacity-30 cursor-not-allowed" : ""}`}
                    title={slot.isBlocked ? "Unblock Slot" : "Block for Maintenance"}
                  >
                    {slot.isBlocked ? <Unlock size={16} /> : <Lock size={16} />}
                  </button>

                  <button
                    onClick={() => handleDeleteSlot(slot._id)}
                    className="p-1.5 bg-arenaBlack text-gray-400 hover:text-red-400 rounded transition-colors"
                    title="Delete Slot"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bulk Generator Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 space-y-4 shadow-glow-lg">
            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2">
              Bulk Generate Time Slots
            </h3>

            <form onSubmit={handleBulkGenerate} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Target Sport Module *</label>
                <select
                  required
                  value={bulkSportId}
                  onChange={(e) => setBulkSportId(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  {sports.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name} ({s.slotDurationMinutes} min blocks)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Start Date *</label>
                <input
                  type="date"
                  required
                  value={bulkStartDate}
                  onChange={(e) => setBulkStartDate(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Number of Days ahead *</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={bulkDays}
                  onChange={(e) => setBulkDays(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-arenaMediumGrey">
                <button
                  type="button"
                  onClick={() => setShowBulkModal(false)}
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={generating}
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow"
                >
                  {generating ? "Generating..." : "Generate Slots"}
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
