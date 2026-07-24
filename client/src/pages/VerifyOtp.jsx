import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../services/authApi";
import { KeyRound, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";

const VerifyOtp = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { verifyOtp } = useAuth();

  const emailFromUrl = searchParams.get("email") || "";
  const [email, setEmail] = useState(emailFromUrl);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length < 6) {
      toast.warning("Please enter 6-digit OTP code");
      return;
    }

    setLoading(true);
    try {
      const res = await verifyOtp(email, otp);
      if (res.success) {
        toast.success("Account verified successfully!");
        navigate("/account");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const res = await authApi.resendOtp({ email });
      if (res.success) {
        toast.info(res.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="bg-arenaBlack text-white min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-8 shadow-glow-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-arenaBlack border border-neonGreen flex items-center justify-center mx-auto shadow-glow">
            <ShieldCheck className="text-neonGreen" size={24} />
          </div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-white">EMAIL VERIFICATION</h1>
          <p className="text-xs text-gray-400">
            Enter the 6-digit code sent to <span className="text-white font-mono">{email}</span>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">6-Digit OTP Code</label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="w-full bg-arenaBlack border border-neonGreen text-center tracking-[0.5em] font-mono text-2xl rounded-lg py-3 text-neonGreen focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-neonGreen text-arenaBlack font-display text-lg tracking-wider uppercase rounded-lg hover:shadow-glow transition-all"
          >
            {loading ? "Verifying..." : "Verify & Activate Account"}
          </button>
        </form>

        <div className="text-xs text-center text-gray-400 pt-2 border-t border-arenaMediumGrey flex items-center justify-between">
          <span>Didn't receive code?</span>
          <button
            onClick={handleResend}
            disabled={resending}
            className="text-neonGreen font-semibold hover:underline disabled:opacity-50"
          >
            {resending ? "Resending..." : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;
