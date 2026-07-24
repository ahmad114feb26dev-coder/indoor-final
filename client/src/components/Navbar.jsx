import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X, User, Shield, LogOut, ArrowRight } from "lucide-react";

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
    { name: "Sports", path: "/cricket" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-arenaBlack/95 backdrop-blur-md border-b border-arenaMediumGrey/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo matching the exact reference screenshot: Stylized emblem + THE CREASE */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-arenaBlack border-2 border-neonGreen flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neonGreen/30 to-transparent" />
            <span className="font-display text-2xl font-black italic tracking-tighter text-white z-10">
              T<span className="text-neonGreen">C</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-display text-2xl tracking-wider uppercase">
            <span className="text-white">THE</span>
            <span className="text-neonGreen drop-shadow-[0_0_12px_rgba(57,255,20,0.6)]">CREASE</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-neonGreen ${
                isActive(link.path) ? "text-neonGreen font-bold" : "text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* User / Action CTA */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="px-3.5 py-1.5 rounded-full bg-arenaDarkGrey border border-neonGreen text-neonGreen text-xs font-semibold flex items-center gap-1.5 hover:bg-neonGreen hover:text-arenaBlack transition-all"
                >
                  <Shield size={14} /> Admin
                </Link>
              )}
              <Link
                to="/account"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-arenaDarkGrey border border-arenaMediumGrey text-white text-xs font-semibold hover:border-neonGreen hover:text-neonGreen transition-all"
              >
                <User size={15} className="text-neonGreen" />
                <span className="max-w-[110px] truncate">{user.name}</span>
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
                className="px-5 py-2.5 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs hover:shadow-glow transition-all flex items-center gap-1.5"
              >
                Book Your Slot <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Hamburger */}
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
                isActive(link.path) ? "text-neonGreen font-bold" : "text-gray-300"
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
                  className="w-full text-center py-2.5 bg-arenaMediumGrey text-white rounded-full font-semibold text-sm"
                >
                  Log In
                </Link>
                <Link
                  to="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 bg-neonGreen text-arenaBlack rounded-full font-bold text-sm"
                >
                  Book Your Slot Now →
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
