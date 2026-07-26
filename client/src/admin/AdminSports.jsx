import React, { useEffect, useState, useRef } from "react";
import { adminApi } from "../services/adminApi";
import { Trophy, Plus, Edit2, Trash2, X, Image as ImageIcon, Link as LinkIcon, Upload, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import GalleryPickerModal from "../components/GalleryPickerModal";

const presetSportImages = [
  { name: "Cricket Turf", url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop" },
  { name: "Badminton Court", url: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop" },
  { name: "Bowling Pitch", url: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop" },
];

const formatImageUrl = (url) => {
  if (!url) return presetSportImages[0].url;
  if (url.startsWith("http://localhost:5000")) return url; // already full URL
  if (url.startsWith("/uploads")) return `http://localhost:5000${url}`;
  return url;
};

const AdminSports = () => {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [uploadingPc, setUploadingPc] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null); // raw File object for PC upload
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    coverImage: "",
    icon: "Activity",
    slotDurationMinutes: 60,
    openTime: "08:00",
    closeTime: "23:00",
    price: "",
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
      coverImage: presetSportImages[0].url,
      icon: "Activity",
      slotDurationMinutes: 60,
      openTime: "08:00",
      closeTime: "23:00",
      price: "",
    });
    setSelectedFile(null);
    setShowModal(true);
  };

  const handleOpenEdit = (sport) => {
    setEditingId(sport._id);
    setForm({
      name: sport.name,
      slug: sport.slug,
      description: sport.description,
      coverImage: sport.coverImage || presetSportImages[0].url,
      icon: sport.icon || "Activity",
      slotDurationMinutes: sport.slotDurationMinutes || 60,
      openTime: sport.operatingHours?.open || "08:00",
      closeTime: sport.operatingHours?.close || "23:00",
      price: sport.price || "",
    });
    setSelectedFile(null);
    setShowModal(true);
  };

  // Store file locally — it will be attached to FormData on submit
  const handlePcImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    // Show a local preview immediately
    const objectUrl = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, coverImage: objectUrl }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Send as FormData so the multer-enabled route can read all fields including coverImage
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("slug", form.slug || form.name.toLowerCase().replace(/ /g, "-"));
    formData.append("description", form.description);
    formData.append("icon", form.icon);
    formData.append("slotDurationMinutes", parseInt(form.slotDurationMinutes) || 60);
    formData.append("operatingHours", JSON.stringify({ open: form.openTime, close: form.closeTime }));
    formData.append("price", parseFloat(form.price) || 0);

    // Attach file if selected from PC (multer reads 'imageFile'), otherwise send URL string
    if (selectedFile) {
      formData.append("imageFile", selectedFile);
    } else {
      formData.append("coverImage", form.coverImage || "");
    }

    try {
      if (editingId) {
        const res = await adminApi.updateSport(editingId, formData);
        if (res.success) toast.success("World Sport Arena updated successfully!");
      } else {
        const res = await adminApi.createSport(formData);
        if (res.success) toast.success("New World Sport Arena created successfully!");
      }
      setShowModal(false);
      fetchSports();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this sport arena module?")) return;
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

  const displayPreviewImage = formatImageUrl(form.coverImage);

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ WORLD SPORT ARENA CMS ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            WORLD <span className="text-neonGreen">SPORT ARENA</span>
          </h1>
          <p className="text-xs text-gray-400 font-mono">
            Manage titles, descriptions, prices, and cover images for all sports arena cards on your website.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add New Sport Arena
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Sports Arenas...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sports.map((sport) => {
            const cardCover = formatImageUrl(sport.coverImage);
            return (
              <div
                key={sport._id}
                className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden flex flex-col justify-between hover:border-neonGreen transition-all shadow-xl group"
              >
                {/* Arena Image Banner Header */}
                <div className="h-44 overflow-hidden relative bg-arenaBlack">
                  <img
                    src={cardCover}
                    alt={sport.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = presetSportImages[0].url;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-arenaBlack/80 backdrop-blur-md text-neonGreen font-mono text-[10px] font-bold rounded-md uppercase border border-arenaMediumGrey">
                    {sport.slotDurationMinutes} mins / slot
                  </span>
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-display text-2xl uppercase text-white font-extrabold">{sport.name}</h3>
                      <span className="text-[10px] font-mono text-neonGreen">Slug: {sport.slug}</span>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed">{sport.description}</p>

                    <div className="text-[11px] text-gray-400 font-mono pt-1">
                      Operating Hours: <strong className="text-white">{sport.operatingHours?.open || "08:00"} - {sport.operatingHours?.close || "23:00"}</strong>
                      {sport.price > 0 && (
                        <span className="ml-3 text-neonGreen font-bold">Rs. {sport.price.toLocaleString()} / session</span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-4 border-t border-arenaMediumGrey">
                    <button
                      onClick={() => handleOpenEdit(sport)}
                      className="flex-1 py-2 bg-arenaBlack border border-arenaMediumGrey text-white rounded-lg text-xs font-bold hover:border-neonGreen hover:text-neonGreen transition-all flex items-center justify-center gap-1.5"
                    >
                      <Edit2 size={14} /> Edit Arena Content & Image
                    </button>
                    <button
                      onClick={() => handleDelete(sport._id)}
                      className="p-2 bg-arenaBlack border border-red-900/60 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                      title="Delete Arena"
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

      {/* Modal */}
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
              <Trophy className="text-neonGreen" size={22} />
              {editingId ? "Edit World Sport Arena" : "Add World Sport Arena"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* ARENA COVER IMAGE SECTION */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-neonGreen/60 space-y-3">
                <span className="text-[11px] font-mono text-neonGreen font-bold uppercase tracking-wider block flex items-center gap-1.5">
                  <ImageIcon size={14} /> Arena Cover Photo *
                </span>

                {/* Live Image Thumbnail Preview */}
                {displayPreviewImage && (
                  <div className="h-32 rounded-lg overflow-hidden relative border border-arenaMediumGrey">
                    <img
                      src={displayPreviewImage}
                      alt="Arena Cover Preview"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = presetSportImages[0].url;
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
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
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
                    <Upload size={14} />
                    {selectedFile ? `✓ ${selectedFile.name.slice(0, 16)}...` : "Upload Photo from PC"}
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
                <label className="block text-gray-300 font-semibold mb-1">Sport Module Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, "-") })}
                  placeholder="e.g. Cricket Nets, Badminton Court"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">URL Slug *</label>
                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="cricket-nets"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief description of turf facilities..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-2.5 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Slot Duration (Mins)</label>
                  <input
                    type="number"
                    required
                    min="15"
                    value={form.slotDurationMinutes}
                    onChange={(e) => setForm({ ...form, slotDurationMinutes: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Price (Rs.) per session</label>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="e.g. 2500"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Open / Close Hours</label>
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={form.openTime}
                    onChange={(e) => setForm({ ...form, openTime: e.target.value })}
                    placeholder="08:00"
                    className="w-1/2 bg-arenaBlack border border-arenaMediumGrey rounded-lg px-2 py-2 text-white text-center font-mono"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="text"
                    value={form.closeTime}
                    onChange={(e) => setForm({ ...form, closeTime: e.target.value })}
                    placeholder="23:00"
                    className="w-1/2 bg-arenaBlack border border-arenaMediumGrey rounded-lg px-2 py-2 text-white text-center font-mono"
                  />
                </div>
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
                  {editingId ? "Save Changes" : "Create Arena"}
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
        onSelectImage={(url) => setForm((prev) => ({ ...prev, coverImage: url }))}
      />
    </div>
  );
};

export default AdminSports;
