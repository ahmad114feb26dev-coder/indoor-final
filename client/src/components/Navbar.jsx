import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X, User, Shield, LogOut, Calendar } from "lucide-react";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Booking", path: "/booking" },
    { name: "Cricket Nets", path: "/cricket" },
    { name: "Badminton", path: "/badminton" },
    { name: "Bowling Net", path: "/bowling-net" },
    { name: "Practice Match", path: "/practice-venue" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-arenaBlack/95 backdrop-blur-md border-b border-arenaMediumGrey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-arenaDarkGrey border border-neonGreen flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <span className="font-display text-2xl text-neonGreen">C</span>
          </div>
          <div>
            <span className="font-display text-2xl tracking-wider text-white">THE CREASE</span>
            <span className="text-xs block text-neonGreen tracking-widest font-semibold uppercase -mt-1">
              ARENA LAHORE
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-neonGreen ${
                isActive(link.path) ? "text-neonGreen border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* User Auth Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="px-3 py-1.5 rounded-md bg-arenaDarkGrey border border-neonGreen/50 text-neonGreen text-xs font-semibold flex items-center gap-1.5 hover:bg-neonGreen hover:text-arenaBlack transition-all"
                >
                  <Shield size={14} />
                  Admin Panel
                </Link>
              )}
              <Link
                to="/account"
                className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-arenaMediumGrey text-white text-sm hover:text-neonGreen transition-colors"
              >
                <User size={16} className="text-neonGreen" />
                <span className="max-w-[100px] truncate">{user.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-300 hover:text-white px-3 py-2"
              >
                Log In
              </Link>
              <Link
                to="/booking"
                className="px-4 py-2 rounded-md bg-neonGreen text-arenaBlack font-bold text-sm hover:shadow-glow transition-all flex items-center gap-1.5"
              >
                <Calendar size={16} />
                Book Now
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-gray-300 hover:text-neonGreen focus:outline-none"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-arenaBlack border-b border-arenaMediumGrey px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-base font-medium ${
                isActive(link.path) ? "text-neonGreen" : "text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-arenaMediumGrey space-y-3">
            {user ? (
              <>
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-neonGreen font-semibold"
                >
                  My Account ({user.name})
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-neonGreen font-semibold"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="block w-full text-left py-2 text-red-400 font-semibold"
                >
                  Log Out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 bg-arenaMediumGrey text-white rounded-md font-semibold"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 bg-neonGreen text-arenaBlack rounded-md font-bold"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
