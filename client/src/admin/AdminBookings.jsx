import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { sportApi } from "../services/sportApi";
import { slotApi } from "../services/slotApi";
import { packageApi } from "../services/packageApi";
import { Calendar, Plus, Search, Filter, CheckCircle2, XCircle, Clock, User } from "lucide-react";
import { toast } from "react-toastify";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [selectedSportFilter, setSelectedSportFilter] = useState("");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Manual Walk-in Modal State
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    sportId: "",
    packageId: "",
    slotId: "",
    paymentStatus: "unpaid",
  });
  const [manualPackages, setManualPackages] = useState([]);
  const [manualSlots, setManualSlots] = useState([]);
  const [manualDate, setManualDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    fetchSports();
    fetchBookings();
  }, [selectedSportFilter, selectedStatusFilter]);

  const fetchSports = async () => {
    const res = await sportApi.getSports();
    if (res.success) setSports(res.data);
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getBookings({
        sport: selectedSportFilter,
        status: selectedStatusFilter,
      });
      if (res.success) {
        setBookings(res.data);
      }
    } catch (err) {
      toast.error("Failed to load bookings ledger");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, newStatus, paymentStatus) => {
    try {
      const res = await adminApi.updateBookingStatus(bookingId, {
        status: newStatus,
        paymentStatus,
      });
      if (res.success) {
        toast.success(res.message);
        fetchBookings();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Status update failed");
    }
  };

  // Manual booking triggers
  const handleManualSportChange = async (sportId) => {
    setManualForm({ ...manualForm, sportId, packageId: "", slotId: "" });
    const sport = sports.find((s) => s._id === sportId);
    if (!sport) return;

    const pkgRes = await packageApi.getPackages(sport.slug);
    if (pkgRes.success) setManualPackages(pkgRes.data);

    const slotRes = await slotApi.getAvailableSlots(sport.slug, manualDate);
    if (slotRes.success) setManualSlots(slotRes.data.filter((s) => !s.isBooked && !s.isBlocked));
  };

  const handleCreateManual = async (e) => {
    e.preventDefault();
    try {
      const res = await adminApi.createManualBooking(manualForm);
      if (res.success) {
        toast.success("Walk-in booking created successfully!");
        setShowManualModal(false);
        fetchBookings();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Manual booking failed");
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const nameMatch = b.user?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const phoneMatch = b.user?.phone?.includes(searchQuery);
    return nameMatch || phoneMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ ARENA BOOKINGS ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            BOOKING <span className="text-neonGreen">LEDGER</span>
          </h1>
        </div>

        <button
          onClick={() => setShowManualModal(true)}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add Walk-in / Phone Booking
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-arenaDarkGrey p-4 rounded-xl border border-arenaMediumGrey flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-2 bg-arenaBlack px-3 py-2 rounded-lg border border-arenaMediumGrey w-full sm:w-64">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search customer name/phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-white focus:outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedSportFilter}
            onChange={(e) => setSelectedSportFilter(e.target.value)}
            className="bg-arenaBlack border border-arenaMediumGrey text-xs text-gray-300 rounded-lg px-3 py-2 focus:border-neonGreen focus:outline-none"
          >
            <option value="">All Sports Modules</option>
            {sports.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>

          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="bg-arenaBlack border border-arenaMediumGrey text-xs text-gray-300 rounded-lg px-3 py-2 focus:border-neonGreen focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table Ledger */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Booking Records...
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
          No booking records found matching current filters.
        </div>
      ) : (
        <div className="bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-arenaBlack text-gray-400 uppercase font-mono border-b border-arenaMediumGrey">
                <tr>
                  <th className="px-4 py-3">Customer Info</th>
                  <th className="px-4 py-3">Sport & Tier</th>
                  <th className="px-4 py-3">Date & Slot</th>
                  <th className="px-4 py-3">Price & Payment</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-arenaMediumGrey text-gray-300">
                {filteredBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-arenaBlack/40 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-bold text-white block">{b.user?.name || "Customer"}</span>
                      <span className="text-gray-400 font-mono text-[11px] block">{b.user?.phone}</span>
                      <span className="text-gray-500 text-[10px] block">{b.user?.email}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-neonGreen uppercase block">{b.sport?.name}</span>
                      <span className="text-gray-400 text-[11px]">{b.package?.name} Tier</span>
                    </td>
                    <td className="px-4 py-3 font-mono">
                      <span className="text-white block">{b.slot?.date || "N/A"}</span>
                      <span className="text-neonGreen text-[11px]">{b.slot?.startTime} - {b.slot?.endTime}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-white font-mono block">Rs. {b.totalPrice?.toLocaleString()}</span>
                      <span className={`text-[10px] uppercase font-bold ${b.paymentStatus === "paid" ? "text-neonGreen" : "text-yellow-400"}`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          b.status === "confirmed"
                            ? "bg-neonGreen/20 text-neonGreen border border-neonGreen/40"
                            : b.status === "completed"
                            ? "bg-blue-900/40 text-blue-400 border border-blue-800"
                            : "bg-red-900/40 text-red-400 border border-red-800"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        onClick={() => handleStatusChange(b._id, "completed", "paid")}
                        className="px-2 py-1 bg-neonGreen/20 text-neonGreen border border-neonGreen/40 rounded hover:bg-neonGreen hover:text-arenaBlack transition-all text-[10px] font-bold"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => handleStatusChange(b._id, "cancelled", b.paymentStatus)}
                        className="px-2 py-1 bg-red-900/30 text-red-400 border border-red-800/60 rounded hover:bg-red-600 hover:text-white transition-all text-[10px] font-bold"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Manual Booking Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-lg p-6 space-y-4">
            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2">
              Create Walk-in / Phone Booking
            </h3>

            <form onSubmit={handleCreateManual} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={manualForm.customerName}
                  onChange={(e) => setManualForm({ ...manualForm, customerName: e.target.value })}
                  placeholder="Ali Hassan"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={manualForm.customerPhone}
                    onChange={(e) => setManualForm({ ...manualForm, customerPhone: e.target.value })}
                    placeholder="+92 300 0000000"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    value={manualForm.customerEmail}
                    onChange={(e) => setManualForm({ ...manualForm, customerEmail: e.target.value })}
                    placeholder="customer@example.com"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Select Sport *</label>
                <select
                  required
                  value={manualForm.sportId}
                  onChange={(e) => handleManualSportChange(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  <option value="">-- Choose Sport Module --</option>
                  {sports.map((s) => (
                    <option key={s._id} value={s._id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {manualPackages.length > 0 && (
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Select Package Tier *</label>
                  <select
                    required
                    value={manualForm.packageId}
                    onChange={(e) => setManualForm({ ...manualForm, packageId: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  >
                    <option value="">-- Choose Package Tier --</option>
                    {manualPackages.map((p) => (
                      <option key={p._id} value={p._id}>{p.name} Tier - Rs. {p.price}</option>
                    ))}
                  </select>
                </div>
              )}

              {manualSlots.length > 0 && (
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Available Slot ({manualDate}) *</label>
                  <select
                    required
                    value={manualForm.slotId}
                    onChange={(e) => setManualForm({ ...manualForm, slotId: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  >
                    <option value="">-- Choose Time Slot --</option>
                    {manualSlots.map((sl) => (
                      <option key={sl._id} value={sl._id}>{sl.startTime} - {sl.endTime}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-arenaMediumGrey">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg"
                >
                  Create Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
