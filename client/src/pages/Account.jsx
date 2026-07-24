import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { bookingApi } from "../services/bookingApi";
import { Calendar, User, Phone, Mail, Clock, XCircle, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "react-toastify";

const Account = () => {
  const { user, updateProfile } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  // Profile Edit State
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [password, setPassword] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await bookingApi.getMyBookings();
      if (res.success) {
        setBookings(res.data);
      }
    } catch (err) {
      toast.error("Failed to load booking history");
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking? The slot will be freed immediately.")) {
      return;
    }
    try {
      const res = await bookingApi.cancelBooking(bookingId);
      if (res.success) {
        toast.success(res.message);
        fetchBookings();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Cancellation failed");
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const updateData = { name, phone };
      if (password) updateData.password = password;
      const res = await updateProfile(updateData);
      if (res.success) {
        toast.success("Profile updated successfully!");
        setPassword("");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-arenaMediumGrey pb-6 gap-4">
          <div>
            <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ MEMBER DASHBOARD ]</span>
            <h1 className="font-display text-4xl uppercase tracking-wider text-white">
              MY ARENA <span className="text-neonGreen">ACCOUNT</span>
            </h1>
            <p className="text-sm text-gray-400 mt-1">Welcome back, {user?.name}</p>
          </div>

          <div className="px-4 py-2 bg-arenaDarkGrey border border-neonGreen/40 rounded-xl text-xs font-mono text-neonGreen">
            Role: <span className="uppercase font-bold">{user?.role}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PROFILE EDIT SIDEBAR */}
          <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-6 h-fit">
            <h2 className="font-display text-xl uppercase tracking-wide text-white border-b border-arenaMediumGrey pb-3 flex items-center gap-2">
              <User size={18} className="text-neonGreen" /> Profile Settings
            </h2>

            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3.5 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ""}
                  className="w-full bg-arenaBlack/50 border border-arenaMediumGrey rounded-lg px-3.5 py-2 text-sm text-gray-400 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3.5 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">New Password (Optional)</label>
                <input
                  type="password"
                  placeholder="Leave blank to keep unchanged"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3.5 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={updating}
                className="w-full py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-lg hover:shadow-glow transition-all"
              >
                {updating ? "Saving Changes..." : "Update Profile"}
              </button>
            </form>
          </div>

          {/* BOOKINGS HISTORY LEDGER */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-display text-2xl uppercase tracking-wide text-white flex items-center gap-2">
              <Calendar size={22} className="text-neonGreen" /> My Arena Bookings
            </h2>

            {loadingBookings ? (
              <div className="p-8 text-center text-neonGreen font-display text-lg bg-arenaDarkGrey rounded-xl">
                Loading your booking history...
              </div>
            ) : bookings.length === 0 ? (
              <div className="p-12 text-center bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey space-y-4">
                <p className="text-gray-400 text-base">You have no active or past arena bookings.</p>
                <a
                  href="/booking"
                  className="inline-block px-6 py-3 bg-neonGreen text-arenaBlack font-bold text-sm rounded-lg hover:shadow-glow transition-all"
                >
                  Book Your First Time Slot
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => {
                  const isCancelled = b.status === "cancelled";
                  return (
                    <div
                      key={b._id}
                      className={`p-6 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all ${
                        isCancelled
                          ? "bg-arenaDarkGrey/40 border-gray-800 opacity-60"
                          : "bg-arenaDarkGrey border-arenaMediumGrey hover:border-neonGreen/60"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="font-display text-2xl uppercase text-white">
                            {b.sport?.name || "Sport Arena"}
                          </span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-arenaBlack border border-neonGreen text-neonGreen font-semibold">
                            {b.package?.name || "Pro"} Tier
                          </span>
                          <span
                            className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase ${
                              isCancelled
                                ? "bg-red-900/40 text-red-400 border border-red-800"
                                : "bg-neonGreen/20 text-neonGreen border border-neonGreen/50"
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300 font-mono">
                          <span>
                            Date: <strong className="text-white">{b.slot?.date || "N/A"}</strong>
                          </span>
                          <span>
                            Slot: <strong className="text-neonGreen">{b.slot?.startTime} - {b.slot?.endTime}</strong>
                          </span>
                          <span>
                            Total: <strong className="text-white">Rs. {b.totalPrice?.toLocaleString()}</strong> ({b.paymentStatus})
                          </span>
                        </div>
                      </div>

                      {!isCancelled && (
                        <button
                          onClick={() => handleCancelBooking(b._id)}
                          className="px-4 py-2 bg-red-900/30 text-red-400 border border-red-800/60 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition-all flex items-center gap-1.5"
                        >
                          <XCircle size={14} /> Cancel Booking
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
