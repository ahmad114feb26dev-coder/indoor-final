import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { featureApi } from "../services/featureApi";
import { Plus, Edit2, Trash2, X, Image as ImageIcon, Sparkles, Laptop, Link as LinkIcon } from "lucide-react";
import { toast } from "react-toastify";
import GalleryPickerModal from "../components/GalleryPickerModal";

const presetFeatureImages = [
  { name: "Floodlights", url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop" },
  { name: "Pro Turf", url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600&auto=format&fit=crop" },
  { name: "Video Tech", url: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=600&auto=format&fit=crop" },
  { name: "Gym Fitness", url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop" },
  { name: "Café Lounge", url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop" },
];

const formatImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const AdminFeatures = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // File Upload State
  const [imageFile, setImageFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    emoji: "⚡",
    image: "",
    displayOrder: 0,
  });

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    setLoading(true);
    try {
      const res = await featureApi.getFeatures();
      if (res.success) setFeatures(res.data);
    } catch (err) {
      toast.error("Failed to load arena features");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setImageFile(null);
    setFilePreview(null);
    setForm({
      title: "",
      description: "",
      emoji: "⚡",
      image: "",
      displayOrder: features.length + 1,
    });
    setShowModal(true);
  };

  const handleOpenEdit = (feat) => {
    setEditingId(feat._id);
    setImageFile(null);
    setFilePreview(null);
    setForm({
      title: feat.title,
      description: feat.description,
      emoji: feat.emoji || "⚡",
      image: feat.image || "",
      displayOrder: feat.displayOrder || 0,
    });
    setShowModal(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("emoji", form.emoji);
    formData.append("displayOrder", form.displayOrder);

    if (imageFile) {
      formData.append("imageFile", imageFile);
    } else {
      formData.append("image", form.image);
    }

    try {
      if (editingId) {
        const res = await adminApi.updateFeature(editingId, formData);
        if (res.success) toast.success("Feature updated successfully!");
      } else {
        const res = await adminApi.createFeature(formData);
        if (res.success) toast.success("New feature added!");
      }
      setShowModal(false);
      setImageFile(null);
      setFilePreview(null);
      fetchFeatures();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feature?")) return;
    try {
      const res = await adminApi.deleteFeature(id);
      if (res.success) {
        toast.success(res.message);
        fetchFeatures();
      }
    } catch (err) {
      toast.error("Failed to delete feature");
    }
  };

  const displayPreviewImage = filePreview || formatImageUrl(form.image);

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ AMENITIES SUITE ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            ARENA <span className="text-neonGreen">FEATURES & AMENITIES</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add New Feature
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Arena Features...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat) => {
            const cardImg = formatImageUrl(feat.image);
            return (
              <div
                key={feat._id}
                className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl p-6 space-y-4 flex flex-col justify-between hover:border-neonGreen/60 transition-all shadow-xl group"
              >
                <div className="space-y-3">
                  {cardImg && (
                    <div className="h-32 rounded-xl overflow-hidden bg-arenaBlack border border-arenaMediumGrey mb-2 relative">
                      <img
                        src={cardImg}
                        alt={feat.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-arenaBlack border border-arenaMediumGrey text-neonGreen flex items-center justify-center text-xl shrink-0 shadow-inner">
                      {feat.emoji || "⚡"}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase text-white leading-snug group-hover:text-neonGreen transition-colors">
                        {feat.title}
                      </h3>
                      <span className="text-[10px] font-mono text-gray-400">Order: #{feat.displayOrder}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed font-normal">{feat.description}</p>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-arenaMediumGrey">
                  <button
                    onClick={() => handleOpenEdit(feat)}
                    className="px-3 py-1.5 bg-arenaBlack text-gray-300 hover:text-neonGreen rounded-lg text-xs font-semibold flex items-center gap-1 border border-arenaMediumGrey"
                  >
                    <Edit2 size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(feat._id)}
                    className="px-3 py-1.5 bg-red-950/40 text-red-400 border border-red-800/60 rounded-lg text-xs font-semibold hover:bg-red-600 hover:text-white transition-all flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Feature Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-md p-6 space-y-4 relative shadow-glow-lg max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <Sparkles className="text-neonGreen" size={22} />
              {editingId ? "Edit Feature / Amenity" : "Add New Feature / Amenity"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-1">
                  <label className="block text-gray-300 font-semibold mb-1">Emoji *</label>
                  <input
                    type="text"
                    required
                    value={form.emoji}
                    onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                    placeholder="💡"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white text-center text-lg focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div className="col-span-3">
                  <label className="block text-gray-300 font-semibold mb-1">Feature Title *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Stadium Lighting / Pro Turf"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Professional floodlights for day & night play..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-2.5 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              {/* IMAGE SLOT WITH PC UPLOAD & GALLERY PICKER */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey space-y-3">
                <span className="text-[11px] font-mono text-neonGreen font-bold uppercase tracking-wider block flex items-center gap-1.5">
                  <ImageIcon size={14} /> Feature Background / Cover Image
                </span>

                {displayPreviewImage && (
                  <div className="h-28 rounded-lg overflow-hidden relative border border-arenaMediumGrey">
                    <img src={displayPreviewImage} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Option 1: File Upload */}
                <div className="bg-arenaDarkGrey p-2.5 rounded-lg border border-arenaMediumGrey space-y-1">
                  <label className="block text-[11px] text-gray-300 font-semibold flex items-center gap-1.5">
                    <Laptop size={14} className="text-neonGreen" /> Option 1: Upload File from PC / Device
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded p-1.5 text-gray-300 text-xs focus:border-neonGreen focus:outline-none cursor-pointer"
                  />
                </div>

                <div className="text-center text-gray-500 font-mono text-[10px] uppercase font-bold">- OR -</div>

                {/* Option 2: Pick from Uploaded Media Gallery */}
                <button
                  type="button"
                  onClick={() => setShowGalleryPicker(true)}
                  className="w-full py-2 rounded-lg text-xs font-bold bg-neonGreen text-arenaBlack border border-neonGreen hover:shadow-glow flex items-center justify-center gap-1.5 shadow-glow"
                >
                  <ImageIcon size={16} /> Option 2: Pick from Uploaded Media Gallery
                </button>

                <div className="text-center text-gray-500 font-mono text-[10px] uppercase font-bold">- OR -</div>

                {/* Option 3: Presets */}
                <div className="bg-arenaDarkGrey p-2.5 rounded-lg border border-arenaMediumGrey space-y-2">
                  <label className="block text-[10px] text-gray-400 font-mono">Option 3: Paste Image URL or Select Preset</label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => {
                      setForm({ ...form, image: e.target.value });
                      setImageFile(null);
                      setFilePreview(null);
                    }}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none text-xs"
                  />

                  <div className="pt-1 flex flex-wrap gap-1">
                    {presetFeatureImages.map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => {
                          setForm({ ...form, image: p.url });
                          setImageFile(null);
                          setFilePreview(null);
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] font-semibold border transition-all ${
                          form.image === p.url && !imageFile
                            ? "bg-neonGreen text-arenaBlack border-neonGreen font-bold"
                            : "bg-arenaBlack text-gray-400 border-arenaMediumGrey hover:text-white"
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Display Order</label>
                <input
                  type="number"
                  value={form.displayOrder}
                  onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) || 0 })}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                />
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
                  {editingId ? "Save Changes" : "Create Feature"}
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
        onSelectImage={(url) => {
          setForm((prev) => ({ ...prev, image: url }));
          setImageFile(null);
          setFilePreview(null);
        }}
      />
    </div>
  );
};

export default AdminFeatures;
