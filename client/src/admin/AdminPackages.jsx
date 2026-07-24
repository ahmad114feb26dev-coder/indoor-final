import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { sportApi } from "../services/sportApi";
import { packageApi } from "../services/packageApi";
import { Package, Plus, Edit2, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";

const AdminPackages = () => {
  const [packages, setPackages] = useState([]);
  const [sports, setSports] = useState([]);
  const [selectedSport, setSelectedSport] = useState("");
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "Pro",
    sportId: "",
    price: 2500,
    durationMinutes: 60,
    featuresText: "Standard Lane Access, Basic Gear, Locker Room",
    highlightBadge: "",
  });

  useEffect(() => {
    fetchSports();
  }, []);

  useEffect(() => {
    fetchPackages();
  }, [selectedSport]);

  const fetchSports = async () => {
    const res = await sportApi.getSports();
    if (res.success) {
      setSports(res.data);
      if (res.data.length > 0 && !selectedSport) {
        setSelectedSport(res.data[0].slug);
        setForm((prev) => ({ ...prev, sportId: res.data[0]._id }));
      }
    }
  };

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const res = await packageApi.getPackages(selectedSport);
      if (res.success) setPackages(res.data);
    } catch (err) {
      toast.error("Failed to load packages");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    const matchedSport = sports.find((s) => s.slug === selectedSport);
    setForm({
      name: "Pro",
      sportId: matchedSport ? matchedSport._id : "",
      price: 2500,
      durationMinutes: 60,
      featuresText: "Standard Lane Access, Basic Gear, Locker Access",
      highlightBadge: "",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (pkg) => {
    setEditingId(pkg._id);
    setForm({
      name: pkg.name,
      sportId: pkg.sport?._id || pkg.sport,
      price: pkg.price,
      durationMinutes: pkg.durationMinutes || 60,
      featuresText: pkg.features ? pkg.features.join(", ") : "",
      highlightBadge: pkg.highlightBadge || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      sport: form.sportId,
      price: parseFloat(form.price),
      durationMinutes: parseInt(form.durationMinutes) || 60,
      features: form.featuresText.split(",").map((f) => f.trim()).filter(Boolean),
      highlightBadge: form.highlightBadge || null,
    };

    try {
      if (editingId) {
        const res = await adminApi.updatePackage(editingId, payload);
        if (res.success) toast.success("Package tier updated!");
      } else {
        const res = await adminApi.createPackage(payload);
        if (res.success) toast.success("Package tier created!");
      }
      setShowModal(false);
      fetchPackages();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this package tier?")) return;
    try {
      const res = await adminApi.deletePackage(id);
      if (res.success) {
        toast.success(res.message);
        fetchPackages();
      }
    } catch (err) {
      toast.error("Failed to delete package");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ TIERS MANAGER ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            PRICING <span className="text-neonGreen">PACKAGES</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add Package Tier
        </button>
      </div>

      {/* Filter */}
      <div className="bg-arenaDarkGrey p-4 rounded-xl border border-arenaMediumGrey flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 uppercase font-mono">Filter by Sport:</span>
          <select
            value={selectedSport}
            onChange={(e) => setSelectedSport(e.target.value)}
            className="bg-arenaBlack border border-arenaMediumGrey text-xs text-white rounded-lg px-3 py-2 focus:border-neonGreen focus:outline-none"
          >
            {sports.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Package Tiers...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg._id}
              className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-neonGreen/60 transition-all"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-display text-2xl uppercase text-neonGreen">{pkg.name} Tier</h3>
                  {pkg.highlightBadge && (
                    <span className="text-[10px] bg-neonGreen text-arenaBlack font-bold px-2 py-0.5 rounded-full uppercase">
                      {pkg.highlightBadge}
                    </span>
                  )}
                </div>

                <div className="font-display text-3xl text-white tabular-nums">
                  Rs. {pkg.price?.toLocaleString()}
                </div>

                <div className="space-y-1 pt-2 border-t border-arenaMediumGrey text-xs text-gray-300">
                  {pkg.features?.map((feat, idx) => (
                    <div key={idx}>• {feat}</div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-arenaMediumGrey">
                <button
                  onClick={() => handleOpenEdit(pkg)}
                  className="px-3 py-1.5 bg-arenaBlack text-gray-300 hover:text-neonGreen rounded-lg text-xs font-semibold flex items-center gap-1 border border-arenaMediumGrey"
                >
                  <Edit2 size={14} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(pkg._id)}
                  className="px-3 py-1.5 bg-red-950/40 text-red-400 border border-red-800/60 rounded-lg text-xs font-semibold hover:bg-red-600 hover:text-white transition-all flex items-center gap-1"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 space-y-4 relative shadow-glow-lg">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2">
              {editingId ? "Edit Package Tier" : "Create Package Tier"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Tier Name *</label>
                <select
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  <option value="Pro">Pro</option>
                  <option value="Best">Best</option>
                  <option value="VIP">VIP</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Target Sport *</label>
                <select
                  value={form.sportId}
                  onChange={(e) => setForm({ ...form, sportId: e.target.value })}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  {sports.map((s) => (
                    <option key={s._id} value={s._id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Price (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    value={form.durationMinutes}
                    onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Features (Comma-separated)</label>
                <textarea
                  rows={3}
                  value={form.featuresText}
                  onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                  placeholder="Standard Lane Access, Gear Provided, Locker Access"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Highlight Badge</label>
                <select
                  value={form.highlightBadge}
                  onChange={(e) => setForm({ ...form, highlightBadge: e.target.value })}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  <option value="">None</option>
                  <option value="Most Popular">Most Popular</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-arenaMediumGrey">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow"
                >
                  {editingId ? "Update Tier" : "Create Tier"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPackages;
