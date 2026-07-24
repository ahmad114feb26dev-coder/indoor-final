import React from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  CalendarCheck,
  Clock,
  Trophy,
  Package,
  Users,
  FileText,
  Image,
  Mail,
  UserCheck,
  LogOut,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";

const AdminLayout = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-arenaBlack text-white flex flex-col items-center justify-center p-6 space-y-4">
        <ShieldAlert size={48} className="text-red-500" />
        <h1 className="font-display text-3xl uppercase">Access Denied</h1>
        <p className="text-gray-400 text-sm">You must be logged in as an Administrator to view this page.</p>
        <Link to="/login" className="px-6 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-lg">
          Log In as Admin
        </Link>
      </div>
    );
  }

  const sidebarNav = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Bookings Ledger", path: "/admin/bookings", icon: CalendarCheck },
    { name: "Slots & Schedule", path: "/admin/slots", icon: Clock },
    { name: "Sports Modules", path: "/admin/sports", icon: Trophy },
    { name: "Pricing Packages", path: "/admin/packages", icon: Package },
    { name: "Users Directory", path: "/admin/users", icon: Users },
    { name: "Blog Posts", path: "/admin/blogs", icon: FileText },
    { name: "Gallery Images", path: "/admin/gallery", icon: Image },
    { name: "Contact Messages", path: "/admin/messages", icon: Mail },
    { name: "Admin Account", path: "/admin/account", icon: UserCheck },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-arenaBlack text-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-arenaDarkGrey border-r border-arenaMediumGrey shrink-0 p-6 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-arenaBlack border border-neonGreen flex items-center justify-center shadow-glow">
              <span className="font-display text-xl text-neonGreen">C</span>
            </div>
            <div>
              <span className="font-display text-xl tracking-wider text-white">CREASE ADMIN</span>
              <span className="text-[10px] block text-neonGreen font-mono uppercase">Control Suite</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {sidebarNav.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/admin"
                  ? location.pathname === "/admin"
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide uppercase transition-all ${
                    isActive
                      ? "bg-neonGreen text-arenaBlack font-bold shadow-glow"
                      : "text-gray-300 hover:bg-arenaMediumGrey hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight size={14} />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Admin Bar */}
        <div className="pt-4 border-t border-arenaMediumGrey space-y-3">
          <div className="text-xs text-gray-400">
            Logged in as <strong className="text-white font-mono block truncate">{user.email}</strong>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-arenaBlack border border-red-900/60 text-red-400 hover:bg-red-600 hover:text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5"
          >
            <LogOut size={14} /> Exit Admin Panel
          </button>
        </div>
      </aside>

      {/* Main Admin Content View */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
