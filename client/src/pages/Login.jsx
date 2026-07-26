import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, LogIn, Zap } from "lucide-react";
import { toast } from "react-toastify";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        toast.success("Welcome back!");
        if (res.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/account");
        }
      }
    } catch (err) {
      if (err.response?.data?.requiresVerification) {
        toast.info(err.response.data.message);
        navigate(`/verify-otp?email=${encodeURIComponent(email)}`);
      } else {
        toast.error(err.response?.data?.message || "Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdmin = async () => {
    setEmail("admin@example.com");
    setPassword("ChangeMe123!");
    setLoading(true);
    try {
      const res = await login("admin@example.com", "ChangeMe123!");
      if (res.success) {
        toast.success("Signed in as Administrator!");
        navigate("/admin");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-arenaBlack text-white min-h-[80vh] flex items-center justify-center py-12 px-4 font-body">
      <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-8 shadow-glow-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-arenaBlack border border-neonGreen flex items-center justify-center mx-auto shadow-glow">
            <LogIn className="text-neonGreen" size={24} />
          </div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-white">MEMBER LOGIN</h1>
          <p className="text-xs text-gray-400">Access your arena bookings and account profile.</p>
        </div>

        {/* 1-CLICK QUICK ADMIN DEMO SIGN IN BUTTON */}
        <button
          type="button"
          onClick={handleQuickAdmin}
          disabled={loading}
          className="w-full py-2.5 bg-arenaBlack border border-neonGreen/80 text-neonGreen font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-neonGreen hover:text-arenaBlack transition-all flex items-center justify-center gap-2 shadow-glow"
        >
          <Zap size={16} /> 1-Click Admin Access (admin@example.com)
        </button>

        <div className="relative text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-arenaMediumGrey"></div>
          </div>
          <span className="relative px-3 bg-arenaDarkGrey text-[10px] text-gray-500 font-mono uppercase">
            OR LOGIN WITH CREDS
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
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
            <label className="block text-xs font-semibold text-gray-300 mb-1">Password</label>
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
            className="w-full py-3 bg-neonGreen text-arenaBlack font-display text-lg tracking-wider uppercase rounded-lg hover:shadow-glow transition-all"
          >
            {loading ? "Signing In..." : "Log In"}
          </button>
        </form>

        <div className="text-xs text-center text-gray-400 pt-2 border-t border-arenaMediumGrey space-y-1">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="text-neonGreen font-semibold hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
