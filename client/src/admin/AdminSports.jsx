import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { Trophy, Plus, Edit2, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";

const AdminSports = () => {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    coverImage: "",
    icon: "Activity",
    slotDurationMinutes: 60,
    openTime: "08:00",
    closeTime: "23:00",
  });

  useEffect(() => {
    fetchSports();
  }, []);

  const fetchSports = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getSports();
      if (res.success) setSports(res.data);
    } catch (err) {
      toast.error("Failed to load sports modules");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      name: "",
      slug: "",
      description: "",
      coverImage: "",
      icon: "Activity",
      slotDurationMinutes: 60,
      openTime: "08:00",
      closeTime: "23:00",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (sport) => {
    setEditingId(sport._id);
    setForm({
      name: sport.name,
      slug: sport.slug,
      description: sport.description,
      coverImage: sport.coverImage || "",
      icon: sport.icon || "Activity",
      slotDurationMinutes: sport.slotDurationMinutes || 60,
      openTime: sport.operatingHours?.open || "08:00",
      closeTime: sport.operatingHours?.close || "23:00",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      slug: form.slug || form.name.toLowerCase().replace(/ /g, "-"),
      description: form.description,
      coverImage: form.coverImage,
      icon: form.icon,
      slotDurationMinutes: parseInt(form.slotDurationMinutes) || 60,
      operatingHours: {
        open: form.openTime,
        close: form.closeTime,
      },
    };

    try {
      if (editingId) {
        const res = await adminApi.updateSport(editingId, payload);
        if (res.success) toast.success("Sport module updated!");
      } else {
        const res = await adminApi.createSport(payload);
        if (res.success) toast.success("New sport module created!");
      }
      setShowModal(false);
      fetchSports();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this sport module?")) return;
    try {
      const res = await adminApi.deleteSport(id);
      if (res.success) {
        toast.success(res.message);
        fetchSports();
      }
    } catch (err) {
      toast.error("Failed to delete sport module");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ SPORTS CONFIG ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            SPORTS <span className="text-neonGreen">MODULES MANAGER</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add New Sport Module
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Sports Modules...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sports.map((sport) => (
            <div
              key={sport._id}
              className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl p-6 space-y-4 flex flex-col justify-between hover:border-neonGreen/60 transition-all"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-2xl uppercase text-white">{sport.name}</h3>
                    <span className="text-xs font-mono text-neonGreen">Slug: {sport.slug}</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-arenaBlack text-gray-300 font-mono border border-arenaMediumGrey">
                    {sport.slotDurationMinutes} mins / slot
                  </span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">{sport.description}</p>

                <div className="text-[11px] text-gray-400 font-mono">
                  Operating Hours: {sport.operatingHours?.open} - {sport.operatingHours?.close}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-arenaMediumGrey">
                <button
                  onClick={() => handleOpenEdit(sport)}
                  className="px-3 py-1.5 bg-arenaBlack text-gray-300 hover:text-neonGreen rounded-lg text-xs font-semibold flex items-center gap-1 border border-arenaMediumGrey"
                >
                  <Edit2 size={14} /> Edit Module
                </button>
                <button
                  onClick={() => handleDelete(sport._id)}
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
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-lg p-6 space-y-4 relative shadow-glow-lg">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2">
              {editingId ? "Edit Sport Module" : "Create Sport Module"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Sport Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Cricket Nets"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Slug (URL identifier)</label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="cricket-nets"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Slot Duration (Mins)</label>
                  <input
                    type="number"
                    value={form.slotDurationMinutes}
                    onChange={(e) => setForm({ ...form, slotDurationMinutes: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Open Time (24h)</label>
                  <input
                    type="text"
                    value={form.openTime}
                    onChange={(e) => setForm({ ...form, openTime: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Close Time (24h)</label>
                  <input
                    type="text"
                    value={form.closeTime}
                    onChange={(e) => setForm({ ...form, closeTime: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={form.coverImage}
                  onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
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
                  {editingId ? "Update Module" : "Create Module"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSports;
