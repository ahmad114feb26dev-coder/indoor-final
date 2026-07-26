import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { Image as ImageIcon, Upload, Trash2, X, Plus, Check, FileImage } from "lucide-react";
import { toast } from "react-toastify";

const categories = ["Cricket", "Badminton", "Bowling Net", "Practice Match Venue", "Arena Facility"];

const samplePresets = [
  { name: "Cricket Net", url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop" },
  { name: "Badminton Court", url: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop" },
  { name: "Bowling Lane", url: "https://images.unsplash.com/photo-1538388149542-5e24932d7b98?q=80&w=1000&auto=format&fit=crop" },
  { name: "Match Pitch", url: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=1000&auto=format&fit=crop" },
];

const formatImageUrl = (url) => {
  if (!url) return samplePresets[0].url;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Upload State
  const [showModal, setShowModal] = useState(false);
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("Arena Facility");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getGallery();
      if (res.success) setImages(res.data);
    } catch (err) {
      toast.error("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFilePreview(URL.createObjectURL(selectedFile));
      setImageUrlInput("");
    }
  };

  const handleSelectPreset = (preset) => {
    setImageUrlInput(preset.url);
    setFile(null);
    setFilePreview(null);
    if (!caption) {
      setCaption(preset.name);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!file && !imageUrlInput) {
      toast.warning("Please select an image file or choose an image preset / URL");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      if (file) {
        formData.append("image", file);
      }
      if (imageUrlInput) {
        formData.append("imageUrl", imageUrlInput);
      }
      formData.append("caption", caption || "Arena Gallery Photo");
      formData.append("category", category);

      const res = await adminApi.uploadGalleryImage(formData);
      if (res.success) {
        toast.success("Photo added to gallery successfully!");
        setShowModal(false);
        setFile(null);
        setFilePreview(null);
        setImageUrlInput("");
        setCaption("");
        fetchImages();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this gallery photo?")) return;
    try {
      const res = await adminApi.deleteGalleryImage(id);
      if (res.success) {
        toast.success(res.message);
        fetchImages();
      }
    } catch (err) {
      toast.error("Failed to delete photo");
    }
  };

  const currentPreview = filePreview || imageUrlInput;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ MEDIA SUITE ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            GALLERY <span className="text-neonGreen">MANAGER</span>
          </h1>
        </div>

        <button
          onClick={() => {
            setShowModal(true);
            if (!imageUrlInput && !file) {
              handleSelectPreset(samplePresets[0]);
            }
          }}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Upload size={18} /> Upload Photo
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Media Files...
        </div>
      ) : images.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
          No gallery images uploaded yet. Click "Upload Photo" to add images.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img._id}
              className="bg-arenaDarkGrey border border-arenaMediumGrey hover:border-neonGreen/60 rounded-2xl overflow-hidden group relative flex flex-col justify-between transition-all"
            >
              <div className="h-48 overflow-hidden relative bg-arenaBlack">
                <img
                  src={formatImageUrl(img.imageUrl)}
                  alt={img.caption || "Gallery Image"}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = samplePresets[0].url;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => handleDelete(img._id)}
                  className="absolute top-2 right-2 p-2 bg-red-600/90 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-700"
                  title="Delete Image"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="p-3.5 text-xs space-y-1">
                <span className="font-mono text-neonGreen text-[10px] uppercase font-bold block">{img.category}</span>
                <p className="text-white font-semibold truncate">{img.caption || "Arena Photo"}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal with Live Image Preview & Selector */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-lg p-6 space-y-4 relative shadow-glow-lg max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <Upload className="text-neonGreen" size={22} />
              Select & Upload Gallery Photo
            </h3>

            <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs">
              {/* LIVE SELECTED IMAGE PREVIEW SLOT */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-neonGreen/60 space-y-2 relative overflow-hidden">
                <span className="text-[11px] font-mono text-neonGreen font-bold uppercase tracking-wider block flex items-center gap-1.5">
                  <ImageIcon size={14} /> Selected Image Slot Preview
                </span>

                {currentPreview ? (
                  <div className="h-44 rounded-lg overflow-hidden relative border border-arenaMediumGrey">
                    <img
                      src={currentPreview}
                      alt="Selected Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = samplePresets[0].url;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2 justify-between">
                      <span className="text-[10px] text-neonGreen font-mono font-bold uppercase">
                        {file ? `Local File: ${file.name}` : "URL / Preset Active"}
                      </span>
                      <span className="text-[9px] bg-neonGreen text-arenaBlack font-bold px-2 py-0.5 rounded-full">
                        Ready to Save
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="h-32 rounded-lg border-2 border-dashed border-arenaMediumGrey flex flex-col items-center justify-center text-gray-500">
                    <FileImage size={28} />
                    <span className="text-[11px] mt-1">No image selected yet</span>
                  </div>
                )}
              </div>

              {/* Option 1: File Dropzone */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey space-y-2">
                <label className="block text-gray-300 font-semibold mb-1">Option 1: Upload File from Device</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg p-2 text-gray-300 focus:border-neonGreen focus:outline-none cursor-pointer"
                />
              </div>

              <div className="text-center text-gray-500 font-mono text-[10px] uppercase font-bold">- OR -</div>

              {/* Option 2: Image URL / Preset Buttons */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey space-y-2">
                <label className="block text-gray-300 font-semibold mb-1">Option 2: Select Preset or Paste Image URL</label>
                <input
                  type="text"
                  value={imageUrlInput}
                  onChange={(e) => {
                    setImageUrlInput(e.target.value);
                    setFile(null);
                    setFilePreview(null);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />

                <div className="pt-1">
                  <span className="text-[10px] text-gray-400 block mb-1">Quick Select Gallery Preset:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {samplePresets.map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => handleSelectPreset(p)}
                        className={`px-3 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                          imageUrlInput === p.url
                            ? "bg-neonGreen text-arenaBlack border-neonGreen font-bold shadow-glow"
                            : "bg-arenaDarkGrey text-gray-300 border-arenaMediumGrey hover:border-neonGreen"
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Photo Title / Caption *</label>
                <input
                  type="text"
                  required
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Floodlit Indoor Turf Net"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Gallery Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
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
                  disabled={uploading}
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow disabled:opacity-50"
                >
                  {uploading ? "Saving..." : "Save Image"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
