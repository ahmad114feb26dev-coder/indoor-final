import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { X, Lock, Mail, User, Phone, KeyRound } from "lucide-react";
import { toast } from "react-toastify";

const AuthModal = ({ isOpen, onClose, onSuccess }) => {
  const { login, register, verifyOtp } = useAuth();
  const [mode, setMode] = useState("login"); // login | register | verify
  const [loading, setLoading] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  if (!isOpen) return null;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        toast.success("Logged in successfully!");
        onSuccess && onSuccess();
        onClose();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await register(name, email, phone, password);
      if (res.success) {
        toast.info(res.message);
        setMode("verify");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await verifyOtp(email, otp);
      if (res.success) {
        toast.success("Account verified successfully!");
        onSuccess && onSuccess();
        onClose();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 relative shadow-glow-lg">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-arenaBlack border border-neonGreen flex items-center justify-center mx-auto mb-3 shadow-glow">
            <Lock className="text-neonGreen" size={24} />
          </div>
          <h2 className="font-display text-2xl tracking-wide text-white uppercase">
            {mode === "login" && "Login to Confirm Booking"}
            {mode === "register" && "Create Arena Account"}
            {mode === "verify" && "Enter Verification OTP"}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {mode === "verify"
              ? `Check ${email} for the 6-digit OTP code.`
              : "Sign in to reserve your time slot instantly."}
          </p>
        </div>

        {/* LOGIN FORM */}
        {mode === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-neonGreen text-arenaBlack font-bold text-sm rounded-lg hover:shadow-glow transition-all"
            >
              {loading ? "Signing In..." : "Log In & Continue"}
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("register")}
                className="text-neonGreen font-semibold hover:underline"
              >
                Register Here
              </button>
            </p>
          </form>
        )}

        {/* REGISTER FORM */}
        {mode === "register" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Zain Ahmed"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="zain@example.com"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Phone Number (PK)</label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-neonGreen text-arenaBlack font-bold text-sm rounded-lg hover:shadow-glow transition-all mt-2"
            >
              {loading ? "Registering..." : "Send Verification OTP"}
            </button>

            <p className="text-xs text-center text-gray-400 mt-3">
              Already registered?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-neonGreen font-semibold hover:underline"
              >
                Log In
              </button>
            </p>
          </form>
        )}

        {/* VERIFY OTP FORM */}
        {mode === "verify" && (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">6-Digit OTP Code</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full bg-arenaBlack border border-neonGreen text-center tracking-[0.5em] font-mono text-xl rounded-lg py-2.5 text-neonGreen focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-neonGreen text-arenaBlack font-bold text-sm rounded-lg hover:shadow-glow transition-all"
            >
              {loading ? "Verifying..." : "Verify OTP & Continue"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
