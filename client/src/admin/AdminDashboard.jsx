import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { CalendarCheck, DollarSign, Users, Mail, Trophy, Activity, ArrowUpRight } from "lucide-react";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await adminApi.getDashboardStats();
      if (res.success) {
        setStats(res.data);
      }
    } catch (err) {
      toast.error("Failed to load dashboard metrics");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-neonGreen font-display text-2xl animate-pulse">
        Loading Admin Dashboard Metrics...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ CONTROL DASHBOARD ]</span>
        <h1 className="font-display text-4xl uppercase tracking-wider text-white">
          ARENA MANAGEMENT <span className="text-neonGreen">OVERVIEW</span>
        </h1>
        <p className="text-sm text-gray-400">Real-time statistics for bookings, revenue, and sport occupancy in Lahore.</p>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-2">
          <div className="flex justify-between items-center text-gray-400 text-xs font-semibold uppercase">
            <span>Bookings Today</span>
            <CalendarCheck size={18} className="text-neonGreen" />
          </div>
          <div className="font-display text-4xl text-white tabular-nums">
            {stats?.bookingsToday || 0}
          </div>
          <span className="text-[11px] text-gray-500 font-mono">Active reserved slots</span>
        </div>

        <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-2">
          <div className="flex justify-between items-center text-gray-400 text-xs font-semibold uppercase">
            <span>Weekly Revenue Est.</span>
            <DollarSign size={18} className="text-neonGreen" />
          </div>
          <div className="font-display text-4xl text-neonGreen tabular-nums">
            Rs. {(stats?.revenueThisWeek || 0).toLocaleString()}
          </div>
          <span className="text-[11px] text-gray-500 font-mono">{stats?.bookingsThisWeekCount || 0} bookings this week</span>
        </div>

        <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-2">
          <div className="flex justify-between items-center text-gray-400 text-xs font-semibold uppercase">
            <span>Total Members</span>
            <Users size={18} className="text-neonGreen" />
          </div>
          <div className="font-display text-4xl text-white tabular-nums">
            {stats?.totalUsers || 0}
          </div>
          <span className="text-[11px] text-neonGreen font-mono">+{stats?.newUsersThisWeek || 0} new this week</span>
        </div>

        <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-2">
          <div className="flex justify-between items-center text-gray-400 text-xs font-semibold uppercase">
            <span>Unread Messages</span>
            <Mail size={18} className="text-neonGreen" />
          </div>
          <div className="font-display text-4xl text-white tabular-nums">
            {stats?.unreadMessagesCount || 0}
          </div>
          <span className="text-[11px] text-gray-500 font-mono">Contact form inquiries</span>
        </div>
      </div>

      {/* Sport Breakdown & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sport-wise Occupancy */}
        <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-4">
          <h3 className="font-display text-xl uppercase tracking-wide text-white flex items-center gap-2">
            <Trophy size={18} className="text-neonGreen" /> Sport Module Occupancy
          </h3>

          <div className="space-y-4">
            {stats?.sportBreakdown?.map((sport) => (
              <div key={sport.slug} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-gray-300">
                  <span className="uppercase">{sport.name}</span>
                  <span className="text-neonGreen font-mono">{sport.bookingCount} Total Bookings</span>
                </div>
                <div className="w-full bg-arenaBlack h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-neonGreen h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (sport.bookingCount / 20) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent 5 Bookings */}
        <div className="bg-arenaDarkGrey p-6 rounded-2xl border border-arenaMediumGrey space-y-4">
          <h3 className="font-display text-xl uppercase tracking-wide text-white flex items-center gap-2">
            <Activity size={18} className="text-neonGreen" /> Recent Bookings Ledger
          </h3>

          <div className="space-y-3">
            {stats?.recentBookings?.length === 0 ? (
              <p className="text-xs text-gray-400">No recent bookings recorded.</p>
            ) : (
              stats?.recentBookings?.map((b) => (
                <div
                  key={b._id}
                  className="p-3 bg-arenaBlack rounded-xl border border-arenaMediumGrey flex justify-between items-center text-xs"
                >
                  <div>
                    <span className="font-bold text-white block uppercase">{b.user?.name || "Customer"}</span>
                    <span className="text-gray-400">{b.sport?.name} | {b.slot?.date} ({b.slot?.startTime})</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-neonGreen font-bold block">Rs. {b.totalPrice}</span>
                    <span className="text-[10px] text-gray-400 uppercase">{b.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
