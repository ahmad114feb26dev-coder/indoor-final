import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { UserCheck, KeyRound, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";

const AdminAccount = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateData = { name, phone };
      if (password) updateData.password = password;
      const res = await updateProfile(updateData);
      if (res.success) {
        toast.success("Admin credentials updated successfully!");
        setPassword("");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update admin profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ SECURITY SETTINGS ]</span>
        <h1 className="font-display text-4xl uppercase tracking-wider text-white">
          ADMIN <span className="text-neonGreen">ACCOUNT CONFIG</span>
        </h1>
      </div>

      <div className="bg-arenaDarkGrey p-8 rounded-2xl border border-neonGreen shadow-glow space-y-6">
        <div className="flex items-center gap-3 border-b border-arenaMediumGrey pb-4">
          <div className="w-12 h-12 rounded-xl bg-arenaBlack border border-neonGreen flex items-center justify-center text-neonGreen">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h3 className="font-display text-2xl uppercase text-white">{user?.name}</h3>
            <span className="text-xs font-mono text-neonGreen">Administrator Portal Credentials</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-gray-300 mb-1">Admin Display Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-white focus:border-neonGreen focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-300 mb-1">Admin Email Address (Read-only)</label>
            <input
              type="email"
              disabled
              value={user?.email || ""}
              className="w-full bg-arenaBlack/50 border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-gray-400 cursor-not-allowed font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-300 mb-1">Contact Phone Number</label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-white focus:border-neonGreen focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-300 mb-1">Change Admin Password</label>
            <input
              type="password"
              placeholder="Enter new strong password (or leave empty)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-white focus:border-neonGreen focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-neonGreen text-arenaBlack font-display text-lg tracking-wider uppercase rounded-xl hover:shadow-glow transition-all"
          >
            {loading ? "Updating Credentials..." : "Save Admin Settings"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminAccount;
