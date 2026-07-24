import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { Users, Search, CheckCircle, XCircle, Shield } from "lucide-react";
import { toast } from "react-toastify";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getUsers();
      if (res.success) setUsers(res.data);
    } catch (err) {
      toast.error("Failed to load user directory");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (userId) => {
    try {
      const res = await adminApi.toggleUserActive(userId);
      if (res.success) {
        toast.info(res.message);
        fetchUsers();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.phone?.includes(search)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ USER ACCOUNTS ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            REGISTERED <span className="text-neonGreen">MEMBERS</span>
          </h1>
        </div>

        <div className="flex items-center gap-2 bg-arenaDarkGrey px-3 py-2 rounded-xl border border-arenaMediumGrey w-full md:w-64">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-xs text-white focus:outline-none w-full"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Member Accounts...
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
          No user accounts found.
        </div>
      ) : (
        <div className="bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-arenaBlack text-gray-400 uppercase font-mono border-b border-arenaMediumGrey">
                <tr>
                  <th className="px-4 py-3">Member Name</th>
                  <th className="px-4 py-3">Contact Email</th>
                  <th className="px-4 py-3">Phone (PK)</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Verified</th>
                  <th className="px-4 py-3 text-right">Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-arenaMediumGrey text-gray-300">
                {filteredUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-arenaBlack/40 transition-colors">
                    <td className="px-4 py-3 font-bold text-white flex items-center gap-2">
                      {u.role === "admin" && <Shield size={14} className="text-neonGreen" />}
                      {u.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-300">{u.email}</td>
                    <td className="px-4 py-3 font-mono text-gray-300">{u.phone || "N/A"}</td>
                    <td className="px-4 py-3 uppercase font-mono text-[10px]">
                      <span
                        className={`px-2 py-0.5 rounded-full ${
                          u.role === "admin"
                            ? "bg-neonGreen text-arenaBlack font-bold"
                            : "bg-arenaBlack text-gray-300 border border-gray-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.isVerified ? (
                        <span className="text-neonGreen flex items-center gap-1 font-semibold text-[10px]">
                          <CheckCircle size={12} /> Verified
                        </span>
                      ) : (
                        <span className="text-yellow-400 flex items-center gap-1 font-semibold text-[10px]">
                          Unverified
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {u.role !== "admin" ? (
                        <button
                          onClick={() => handleToggleActive(u._id)}
                          className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                            u.isActive
                              ? "bg-neonGreen/20 text-neonGreen border border-neonGreen/40 hover:bg-red-900 hover:text-white"
                              : "bg-red-950/40 text-red-400 border border-red-800 hover:bg-neonGreen hover:text-arenaBlack"
                          }`}
                        >
                          {u.isActive ? "Deactivate Account" : "Activate Account"}
                        </button>
                      ) : (
                        <span className="text-[10px] text-gray-500 font-mono">Protected Admin</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
