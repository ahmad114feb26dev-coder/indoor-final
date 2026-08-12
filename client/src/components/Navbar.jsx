import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import logo from '../assets/logo5.png';
import {
  Menu,
  X,
  User,
  Shield,
  LogOut,
  ChevronDown,
  CircleDot,
  Activity,
  Target,
  Trophy,
  ArrowRight,
  BookOpen,
  Sun,
  Moon,
} from "lucide-react";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sportsDropdownOpen, setSportsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const sportsSubmenu = [
    { name: "Cricket Nets", path: "/cricket", icon: CircleDot, desc: "Automated bowling & turf nets" },
    { name: "Badminton Court", path: "/badminton", icon: Activity, desc: "BWF rubberized court mats" },
    { name: "Bowling Net", path: "/bowling-net", icon: Target, desc: "Radar pitch speed lanes" },
    { name: "Practice Match Venue", path: "/practice-venue", icon: Trophy, desc: "Full pitch 6v6/8v8 matches" },
  ];

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Booking", path: "/booking" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0C]/95 dark-nav-header backdrop-blur-md border-b border-arenaMediumGrey/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand logo */}
        <Link to="/" className="flex items-center group">
          <img
            src={logo}
            alt="The Crease Logo"
            className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 font-body">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-neonGreen ${isActive("/") ? "text-neonGreen font-bold border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
          >
            Home
          </Link>

          <Link
            to="/booking"
            className={`text-sm font-medium transition-colors hover:text-neonGreen ${isActive("/booking") ? "text-neonGreen font-bold border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
          >
            Booking
          </Link>

          {/* SPORTS SUBMENU DROPDOWN */}
          <div
            className="relative py-6"
            onMouseEnter={() => setSportsDropdownOpen(true)}
            onMouseLeave={() => setSportsDropdownOpen(false)}
          >
            <button
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-neonGreen ${["/cricket", "/badminton", "/bowling-net", "/practice-venue"].includes(location.pathname)
                ? "text-neonGreen font-bold"
                : "text-gray-300"
                }`}
            >
              <span>Sports & Arenas</span>
              <ChevronDown size={15} className={`transition-transform ${sportsDropdownOpen ? "rotate-180 text-neonGreen" : ""}`} />
            </button>

            {/* Dropdown Menu Box */}
            {sportsDropdownOpen && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-72 bg-arenaDarkGrey border border-neonGreen/60 rounded-2xl p-3 shadow-glow-lg backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="text-[10px] font-mono text-neonGreen uppercase tracking-widest px-3 py-1 mb-1 border-b border-arenaMediumGrey">
                  Select Sports Module
                </div>
                <div className="space-y-1">
                  {sportsSubmenu.map((sub) => {
                    const SubIcon = sub.icon;
                    return (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        onClick={() => setSportsDropdownOpen(false)}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-arenaBlack hover:text-neonGreen transition-all group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-arenaBlack border border-arenaMediumGrey group-hover:border-neonGreen flex items-center justify-center text-neonGreen shrink-0 mt-0.5">
                          <SubIcon size={16} />
                        </div>
                        <div>
                          <span className="font-display text-sm font-bold block text-white group-hover:text-neonGreen">
                            {sub.name}
                          </span>
                          <span className="text-[11px] text-gray-400 block leading-tight">
                            {sub.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            className={`text-sm font-medium transition-colors hover:text-neonGreen ${isActive("/gallery") ? "text-neonGreen font-bold border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
          >
            Gallery
          </Link>

          <Link
            to="/blog"
            className={`text-sm font-medium transition-colors hover:text-neonGreen ${isActive("/blog") || location.pathname.startsWith("/blog") ? "text-neonGreen font-bold border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
          >
            Blog
          </Link>

          <Link
            to="/about"
            className={`text-sm font-medium transition-colors hover:text-neonGreen ${isActive("/about") ? "text-neonGreen font-bold border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors hover:text-neonGreen ${isActive("/contact") ? "text-neonGreen font-bold border-b-2 border-neonGreen pb-1" : "text-gray-300"
              }`}
          >
            Contact
          </Link>
        </nav>

        {/* User / Action CTA */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-arenaDarkGrey border border-arenaMediumGrey text-neonGreen hover:border-neonGreen hover:shadow-glow transition-all duration-300 flex items-center justify-center group"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Moon size={18} className="transform transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            ) : (
              <Sun size={18} className="text-amber-500 transform transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="px-3.5 py-1.5 rounded-full bg-arenaDarkGrey border border-neonGreen text-neonGreen text-xs font-semibold flex items-center gap-1.5 hover:bg-neonGreen hover:text-arenaBlack transition-all shadow-glow"
                >
                  <Shield size={14} /> Admin
                </Link>
              )}
              <Link
                to="/account"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-arenaDarkGrey border border-arenaMediumGrey text-white text-xs font-semibold hover:border-neonGreen hover:text-neonGreen transition-all"
              >
                <User size={15} className="text-neonGreen" />
                <span>{user.name}</span>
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
                className="text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/booking"
                className="px-5 py-2.5 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs hover:shadow-glow hover:scale-105 transition-all flex items-center gap-1.5"
              >
                <span>Book Slot</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-arenaDarkGrey border border-arenaMediumGrey text-neonGreen hover:border-neonGreen transition-all duration-300 flex items-center justify-center group"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Moon size={18} className="transform transition-transform duration-300 group-hover:-rotate-12" />
            ) : (
              <Sun size={18} className="text-amber-500 transform transition-transform duration-300 group-hover:rotate-45" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-arenaDarkGrey border-b border-arenaMediumGrey px-4 pt-2 pb-6 space-y-3 font-body">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-base font-semibold ${isActive(link.path)
                ? "bg-arenaBlack text-neonGreen border border-neonGreen/40"
                : "text-gray-300 hover:bg-arenaBlack hover:text-white"
                }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Sports Submenu list in Mobile */}
          <div className="pt-2 border-t border-arenaMediumGrey space-y-1">
            <span className="text-[10px] font-mono text-neonGreen uppercase tracking-widest px-3 block">
              Sports Arenas
            </span>
            {sportsSubmenu.map((sub) => (
              <Link
                key={sub.path}
                to={sub.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 text-sm text-gray-300 hover:text-neonGreen"
              >
                • {sub.name}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-arenaMediumGrey">
            {user ? (
              <div className="space-y-2">
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-white"
                >
                  <User size={16} className="text-neonGreen" /> My Account ({user.name})
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-neonGreen"
                  >
                    <Shield size={16} /> Admin Control Suite
                  </Link>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-red-400 flex items-center gap-2"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center text-sm font-semibold text-white bg-arenaBlack rounded-xl border border-arenaMediumGrey"
                >
                  Sign In
                </Link>
                <Link
                  to="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center text-sm font-bold text-arenaBlack bg-neonGreen rounded-xl"
                >
                  Book Slot Now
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
