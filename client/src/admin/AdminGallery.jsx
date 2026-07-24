import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { Image, Upload, Trash2, Plus, X } from "lucide-react";
import { toast } from "react-toastify";

const categories = ["Cricket", "Badminton", "Bowling Net", "Practice Match Venue", "Arena Facility"];

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Upload State
  const [showModal, setShowModal] = useState(false);
  const [file, setFile] = useState(null);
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

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!file && !imageUrlInput) {
      toast.warning("Please select an image file or provide an Image URL");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      if (file) {
        formData.append("image", file);
      } else {
        formData.append("imageUrl", imageUrlInput);
      }
      formData.append("caption", caption);
      formData.append("category", category);

      const res = await adminApi.uploadGalleryImage(formData);
      if (res.success) {
        toast.success("Image uploaded to gallery!");
        setShowModal(false);
        setFile(null);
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
          onClick={() => setShowModal(true)}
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
          No gallery images uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img._id}
              className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden group relative flex flex-col justify-between"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={img.imageUrl} alt={img.caption} className="w-full h-full object-cover" />
                <button
                  onClick={() => handleDelete(img._id)}
                  className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete Image"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="p-3 text-xs">
                <span className="font-mono text-neonGreen text-[10px] uppercase block">{img.category}</span>
                <p className="text-white font-semibold truncate">{img.caption || "Arena Image"}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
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
              Upload Gallery Photo
            </h3>

            <form onSubmit={handleUploadSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Select File (Multer Upload)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-2 text-gray-300"
                />
              </div>

              <div className="text-center text-gray-500 font-mono text-[10px]">OR</div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Image URL (Unsplash / External)</label>
                <input
                  type="text"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Caption / Title</label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Floodlit Cricket Turf Nets"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Category</label>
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
                  className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-6 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg hover:shadow-glow"
                >
                  {uploading ? "Uploading..." : "Upload Image"}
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
