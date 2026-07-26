import React, { useEffect, useState, useRef } from "react";
import { adminApi } from "../services/adminApi";
import { sportApi } from "../services/sportApi";
import { packageApi } from "../services/packageApi";
import { Plus, Edit2, Trash2, X, Image as ImageIcon, Link as LinkIcon, Upload, Loader2, Package as PackageIcon } from "lucide-react";
import { toast } from "react-toastify";
import GalleryPickerModal from "../components/GalleryPickerModal";

const samplePresets = [
  { name: "Cricket Turf", url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop" },
  { name: "Match Pitch", url: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop" },
  { name: "Bowling Lane", url: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=600&auto=format&fit=crop" },
  { name: "Badminton", url: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=600&auto=format&fit=crop" },
];

const defaultSportsList = [
  { name: "Cricket Nets", slug: "cricket-nets" },
  { name: "Badminton Court", slug: "badminton-court" },
  { name: "Bowling Net", slug: "bowling-net" },
  { name: "Practice Match Venue", slug: "practice-match-venue" },
];

const formatImageUrl = (url) => {
  if (!url) return samplePresets[0].url;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const AdminPackages = () => {
  const [packages, setPackages] = useState([]);
  const [sports, setSports] = useState(defaultSportsList);
  const [selectedSport, setSelectedSport] = useState(""); // Default: "All Sports"
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [uploadingPc, setUploadingPc] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: "Lane Booking",
    sportId: "",
    image: "",
    price: 2500,
    durationMinutes: 60,
    description: "Premium turf lane with full cricket setup, bowling machine available.",
    featuresText: "Standard Lane Access, Basic Gear Provided, Locker & Shower Access",
    highlightBadge: "Popular",
  });

  useEffect(() => {
    fetchSports();
  }, []);

  useEffect(() => {
    fetchPackages();
  }, [selectedSport]);

  const fetchSports = async () => {
    try {
      const res = await sportApi.getSports();
      if (res.success && res.data.length > 0) {
        setSports(res.data);
        setForm((prev) => ({ ...prev, sportId: prev.sportId || res.data[0]._id }));
      }
    } catch (err) {
      console.error("Error fetching sports:", err);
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
    const defaultSport = sports.find((s) => s.slug === selectedSport) || sports[0];
    setForm({
      name: "Lane Booking",
      sportId: defaultSport ? defaultSport._id : "",
      image: samplePresets[0].url,
      price: 2500,
      durationMinutes: 60,
      description: "Premium turf lane with full cricket setup, bowling machine available.",
      featuresText: "Standard Lane Access, Basic Gear Provided, Locker & Shower Access",
      highlightBadge: "Popular",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (pkg) => {
    setEditingId(pkg._id);
    setForm({
      name: pkg.name,
      sportId: pkg.sport?._id || pkg.sport || "",
      image: pkg.image || samplePresets[0].url,
      price: pkg.price,
      durationMinutes: pkg.durationMinutes || 60,
      description: pkg.description || "",
      featuresText: pkg.features ? pkg.features.join(", ") : "",
      highlightBadge: pkg.highlightBadge || "",
    });
    setShowModal(true);
  };

  const handlePcImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("caption", file.name.replace(/\.[^/.]+$/, ""));
    formData.append("category", "Arena Facility");

    setUploadingPc(true);
    try {
      const res = await adminApi.uploadGalleryImage(formData);
      if (res.success) {
        toast.success("Package banner image uploaded from PC successfully!");
        setForm((prev) => ({ ...prev, image: formatImageUrl(res.data.imageUrl) }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload image from PC");
    } finally {
      setUploadingPc(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      sport: form.sportId || undefined,
      image: form.image,
      price: parseFloat(form.price),
      durationMinutes: parseInt(form.durationMinutes) || 60,
      description: form.description,
      features: form.featuresText.split(",").map((f) => f.trim()).filter(Boolean),
      highlightBadge: form.highlightBadge || "",
    };

    try {
      if (editingId) {
        const res = await adminApi.updatePackage(editingId, payload);
        if (res.success) toast.success("Premium package tier updated successfully!");
      } else {
        const res = await adminApi.createPackage(payload);
        if (res.success) toast.success("New premium package created successfully!");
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

  const displayPreviewImage = formatImageUrl(form.image);
  const displaySportsList = sports.length > 0 ? sports : defaultSportsList;

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ PREMIUM TIERS CMS ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white font-black">
            PREMIUM <span className="text-neonGreen">PACKAGES ADMIN</span>
          </h1>
          <p className="text-xs text-gray-400 font-mono">
            Customize package titles, prices, descriptions, features, badges, and cover images.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add Premium Package
        </button>
      </div>

      {/* Filter dropdown */}
      <div className="bg-arenaDarkGrey p-4 rounded-xl border border-arenaMediumGrey flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs text-neonGreen font-mono uppercase font-bold tracking-wider">
            Filter by Sport:
          </span>
          <select
            value={selectedSport}
            onChange={(e) => setSelectedSport(e.target.value)}
            className="bg-arenaBlack border border-neonGreen text-xs text-white font-bold rounded-lg px-4 py-2 focus:border-neonGreen focus:outline-none shadow-glow cursor-pointer"
          >
            <option value="">All Sports</option>
            {displaySportsList.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-gray-400 font-mono hidden sm:block">
          Showing <strong className="text-neonGreen">{packages.length}</strong> active packages
        </span>
      </div>

      {/* Grid displaying package cards */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Premium Packages...
        </div>
      ) : packages.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400 text-sm">
          No packages found. Click "Add Premium Package" to create your first package.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const cardImg = formatImageUrl(pkg.image);
            const sportName = pkg.sport?.name || "All Arenas";
            return (
              <div
                key={pkg._id}
                className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-neonGreen transition-all shadow-xl"
              >
                {/* Image Header Slot */}
                <div className="h-44 overflow-hidden relative bg-arenaBlack">
                  <img
                    src={cardImg}
                    alt={pkg.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = samplePresets[0].url;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-transparent to-transparent" />

                  {/* Sport Module Badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-arenaBlack/80 backdrop-blur-md text-gray-300 font-mono text-[10px] rounded-md uppercase border border-arenaMediumGrey">
                    {sportName}
                  </span>

                  {pkg.highlightBadge && (
                    <span className="absolute top-3 right-3 px-3 py-1 bg-neonGreen text-arenaBlack font-display font-extrabold text-[10px] rounded-full uppercase tracking-wider shadow-glow">
                      {pkg.highlightBadge}
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between text-left">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl uppercase font-black text-white">
                      {pkg.name}
                    </h3>
                    <div className="text-2xl font-display font-black text-neonGreen">
                      Rs. {pkg.price.toLocaleString()} <span className="text-xs text-gray-400 font-normal">/ {pkg.durationMinutes || 60} mins</span>
                    </div>

                    {pkg.description && (
                      <p className="text-xs text-gray-300 font-body leading-relaxed">{pkg.description}</p>
                    )}

                    <ul className="space-y-1.5 pt-2 text-xs text-gray-300 border-t border-arenaMediumGrey">
                      {pkg.features?.map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-neonGreen font-bold">•</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-arenaMediumGrey">
                    <button
                      onClick={() => handleOpenEdit(pkg)}
                      className="flex-1 py-2 bg-arenaBlack border border-arenaMediumGrey text-white rounded-lg text-xs font-bold hover:border-neonGreen hover:text-neonGreen transition-all flex items-center justify-center gap-1.5"
                    >
                      <Edit2 size={14} /> Edit Package
                    </button>
                    <button
                      onClick={() => handleDelete(pkg._id)}
                      className="p-2 bg-arenaBlack border border-red-900/60 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                      title="Delete Package"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Package Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 space-y-4 relative shadow-glow-lg max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2 font-black">
              <PackageIcon className="text-neonGreen" size={22} />
              {editingId ? "Edit Premium Package" : "Add Premium Package"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* PACKAGE BANNER IMAGE SLOT */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-neonGreen/60 space-y-3">
                <span className="text-[11px] font-mono text-neonGreen font-bold uppercase tracking-wider block flex items-center gap-1.5">
                  <ImageIcon size={14} /> Package Banner Image *
                </span>

                {/* Live Image Thumbnail Preview */}
                {displayPreviewImage && (
                  <div className="h-32 rounded-lg overflow-hidden relative border border-arenaMediumGrey">
                    <img
                      src={displayPreviewImage}
                      alt="Banner Preview"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = samplePresets[0].url;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Image URL Input */}
                <div className="relative">
                  <LinkIcon className="absolute left-2.5 top-2.5 text-gray-500" size={14} />
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg pl-8 pr-3 py-2 text-white focus:border-neonGreen focus:outline-none text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {/* PC File Upload Input Button */}
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePcImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingPc}
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    className="py-2.5 px-3 rounded-lg text-xs font-bold bg-arenaDarkGrey text-white border border-neonGreen hover:bg-neonGreen hover:text-arenaBlack transition-all flex items-center justify-center gap-1.5 shadow-glow disabled:opacity-50"
                  >
                    {uploadingPc ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                    {uploadingPc ? "Uploading..." : "Upload Photo from PC"}
                  </button>

                  {/* Pick from Uploaded Gallery */}
                  <button
                    type="button"
                    onClick={() => setShowGalleryPicker(true)}
                    className="py-2.5 px-3 rounded-lg text-xs font-bold bg-neonGreen text-arenaBlack border border-neonGreen hover:shadow-glow flex items-center justify-center gap-1.5 shadow-glow"
                  >
                    <ImageIcon size={14} /> Pick from Gallery
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Package Title / Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Lane Booking, Coaching Session, VIP Lounge Access"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Package Description *</label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="e.g. Premium turf lane with full cricket setup, bowling machine available."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-2.5 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Target Sport Module</label>
                <select
                  value={form.sportId}
                  onChange={(e) => setForm({ ...form, sportId: e.target.value })}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  <option value="">All Sports</option>
                  {displaySportsList.map((s) => (
                    <option key={s._id || s.slug} value={s._id || s.slug}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Price (PKR) *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    required
                    min="15"
                    value={form.durationMinutes}
                    onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Features (Comma-separated list)</label>
                <textarea
                  rows={2}
                  value={form.featuresText}
                  onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                  placeholder="Standard Lane Access, Basic Gear, Locker Access"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-2.5 text-white focus:border-neonGreen focus:outline-none"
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
                  <option value="POPULAR">POPULAR</option>
                  <option value="PRO">PRO</option>
                  <option value="VIP">VIP</option>
                  <option value="BEST VALUE">BEST VALUE</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-arenaMediumGrey">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow"
                >
                  {editingId ? "Save Changes" : "Create Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gallery Image Picker Modal */}
      <GalleryPickerModal
        isOpen={showGalleryPicker}
        onClose={() => setShowGalleryPicker(false)}
        onSelectImage={(url) => setForm((prev) => ({ ...prev, image: url }))}
      />
    </div>
  );
};

export default AdminPackages;
