import React, { useState, useEffect } from "react";
import { galleryApi } from "../services/galleryApi";
import { X } from "lucide-react";

const categories = ["All", "Cricket", "Badminton", "Bowling Net", "Practice Match Venue", "Arena Facility"];
const fallbackImage = "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop";

const formatImageUrl = (url) => {
  if (!url) return fallbackImage;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [activeLightBox, setActiveLightBox] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const res = await galleryApi.getGallery(selectedCategory);
        if (res.success) {
          setImages(res.data);
        }
      } catch (err) {
        console.error("Gallery fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, [selectedCategory]);

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ PHOTO GALLERY ]</span>
          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-wider text-white">
            EXPLORE THE <span className="text-neonGreen">ARENA FACILITY</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            High-definition photos of our cricket nets, badminton courts, bowling lanes, and practice match venues under floodlights.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border ${
                selectedCategory === cat
                  ? "bg-neonGreen text-arenaBlack border-neonGreen shadow-glow"
                  : "bg-arenaDarkGrey text-gray-300 border-arenaMediumGrey hover:border-neonGreen/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        {loading ? (
          <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
            Loading Gallery Images...
          </div>
        ) : images.length === 0 ? (
          <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
            No gallery images found for this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img) => {
              const srcUrl = formatImageUrl(img.imageUrl);
              return (
                <div
                  key={img._id}
                  onClick={() => setActiveLightBox(img)}
                  className="group relative h-64 rounded-xl overflow-hidden bg-arenaDarkGrey border border-arenaMediumGrey cursor-pointer hover:border-neonGreen transition-all"
                >
                  <img
                    src={srcUrl}
                    alt={img.caption || "Arena Photo"}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-arenaBlack via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                    <span className="text-xs font-mono text-neonGreen uppercase font-bold">{img.category}</span>
                    <p className="text-sm font-semibold text-white truncate">{img.caption || "Arena Facility"}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightBox && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-arenaDarkGrey border border-neonGreen rounded-2xl overflow-hidden p-2 shadow-glow-lg">
            <button
              onClick={() => setActiveLightBox(null)}
              className="absolute top-4 right-4 text-white bg-arenaBlack p-2 rounded-full hover:text-neonGreen z-10 border border-arenaMediumGrey"
            >
              <X size={20} />
            </button>
            <img
              src={formatImageUrl(activeLightBox.imageUrl)}
              alt={activeLightBox.caption}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = fallbackImage;
              }}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            {activeLightBox.caption && (
              <div className="p-4 text-center">
                <p className="text-neonGreen font-display text-lg uppercase tracking-wide font-bold">
                  {activeLightBox.caption}
                </p>
                <span className="text-xs text-gray-400 font-mono">{activeLightBox.category}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
