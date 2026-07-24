import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Phone, Lock, UserPlus } from "lucide-react";
import { toast } from "react-toastify";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await register(name, email, phone, password);
      if (res.success) {
        toast.info(res.message);
        navigate(`/verify-otp?email=${encodeURIComponent(email)}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-arenaBlack text-white min-h-[85vh] flex items-center justify-center py-12 px-4">
      <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-8 shadow-glow-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-arenaBlack border border-neonGreen flex items-center justify-center mx-auto shadow-glow">
            <UserPlus className="text-neonGreen" size={24} />
          </div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-white">CREATE ACCOUNT</h1>
          <p className="text-xs text-gray-400">Register to book time slots and track play history.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Full Name *</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Zain Ahmed"
                className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="zain@example.com"
                className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number (Pakistani Format) *</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 1234567"
                className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Password *</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="password"
                required
                minLength={6}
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
            {loading ? "Registering..." : "Send Verification OTP"}
          </button>
        </form>

        <div className="text-xs text-center text-gray-400 pt-2 border-t border-arenaMediumGrey">
          Already have an account?{" "}
          <Link to="/login" className="text-neonGreen font-semibold hover:underline">
            Log In Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
