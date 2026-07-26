import React, { useEffect, useState, useRef } from "react";
import { galleryApi } from "../services/galleryApi";
import { adminApi } from "../services/adminApi";
import { Image as ImageIcon, X, Check, Upload, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

const categories = ["All", "Cricket", "Badminton", "Bowling Net", "Practice Match Venue", "Arena Facility"];
const fallbackImage = "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop";

const formatImageUrl = (url) => {
  if (!url) return fallbackImage;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const GalleryPickerModal = ({ isOpen, onClose, onSelectImage }) => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      fetchGallery();
    }
  }, [isOpen, selectedCategory]);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await galleryApi.getGallery(selectedCategory);
      if (res.success) {
        setImages(res.data);
      }
    } catch (err) {
      console.error("Error fetching gallery images:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("caption", file.name.replace(/\.[^/.]+$/, ""));
    formData.append("category", selectedCategory === "All" ? "Arena Facility" : selectedCategory);

    setUploading(true);
    try {
      const res = await adminApi.uploadGalleryImage(formData);
      if (res.success) {
        toast.success("Photo uploaded successfully from PC!");
        const newUrl = formatImageUrl(res.data.imageUrl);
        onSelectImage(newUrl);
        onClose();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload photo");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 font-body">
      <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-3xl p-6 space-y-4 relative shadow-glow-lg max-h-[85vh] flex flex-col justify-between">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-arenaMediumGrey pb-3">
          <h3 className="font-display text-2xl uppercase text-white flex items-center gap-2">
            <ImageIcon className="text-neonGreen" size={24} />
            Pick Image from Gallery
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Upload from PC & Category Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all border ${
                  selectedCategory === cat
                    ? "bg-neonGreen text-arenaBlack border-neonGreen font-bold shadow-glow"
                    : "bg-arenaDarkGrey text-gray-300 border-arenaMediumGrey hover:border-neonGreen"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* PC Upload Button */}
          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className="px-4 py-2 bg-neonGreen text-arenaBlack font-bold text-xs rounded-lg hover:shadow-glow transition-all flex items-center gap-2 shrink-0 shadow-glow disabled:opacity-50"
            >
              {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
              {uploading ? "Uploading..." : "Upload Photo from PC"}
            </button>
          </div>
        </div>

        {/* Image Grid Container */}
        <div className="flex-1 overflow-y-auto min-h-[300px] max-h-[450px] py-2 pr-1">
          {loading ? (
            <div className="p-12 text-center text-neonGreen font-display text-lg animate-pulse">
              Loading Media Gallery...
            </div>
          ) : images.length === 0 ? (
            <div className="p-12 text-center bg-arenaBlack rounded-xl border border-arenaMediumGrey text-gray-400 text-xs space-y-3">
              <p>No gallery images found for category "{selectedCategory}".</p>
              <button
                type="button"
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
                className="px-4 py-2 bg-neonGreen text-arenaBlack font-bold rounded-lg text-xs"
              >
                Upload First Photo from PC
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images.map((img) => {
                const fullUrl = formatImageUrl(img.imageUrl);
                return (
                  <div
                    key={img._id}
                    onClick={() => {
                      onSelectImage(fullUrl);
                      onClose();
                    }}
                    className="group relative h-36 rounded-xl overflow-hidden bg-arenaBlack border border-arenaMediumGrey cursor-pointer hover:border-neonGreen hover:shadow-glow transition-all flex flex-col justify-between"
                  >
                    <img
                      src={fullUrl}
                      alt={img.caption || "Gallery Image"}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = fallbackImage;
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-arenaBlack/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-end">
                      <span className="text-[9px] font-mono text-neonGreen font-bold uppercase">{img.category}</span>
                      <p className="text-[11px] font-semibold text-white truncate">{img.caption || "Select Photo"}</p>
                      <span className="mt-1 px-2 py-0.5 bg-neonGreen text-arenaBlack font-bold text-[9px] rounded uppercase self-start flex items-center gap-1 shadow-glow">
                        <Check size={10} /> Select Image
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-arenaMediumGrey flex justify-between items-center text-xs">
          <span className="text-gray-400 font-mono">
            Showing <strong className="text-neonGreen">{images.length}</strong> photos
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-arenaBlack text-gray-400 rounded-lg font-semibold hover:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryPickerModal;
