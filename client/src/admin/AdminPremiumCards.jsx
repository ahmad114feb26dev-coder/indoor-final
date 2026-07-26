import React, { useEffect, useState, useRef } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { Save, RotateCcw, Upload, Image as ImageIcon, Loader2 } from "lucide-react";

const API_BASE = "http://localhost:5000";

const formatImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("/uploads")) return `${API_BASE}${url}`;
  return url;
};

const BADGE_OPTIONS = ["POPULAR", "PRO", "VIP", "NEW", ""];

const AdminPremiumCards = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [edits, setEdits] = useState({});
  const [imageFiles, setImageFiles] = useState({});
  const [imagePreviews, setImagePreviews] = useState({});
  const fileRefs = useRef({});

  const fetchCards = async () => {
    setLoading(true);
    try {
      const res = await api.get("/premium-cards");
      if (res.data.success) {
        const data = res.data.data;
        setCards(data);
        const initial = {};
        data.forEach((c) => {
          initial[c._id] = {
            name: c.name,
            price: c.price,
            durationMinutes: c.durationMinutes,
            description: c.description,
            features: c.features.join("\n"),
            highlightBadge: c.highlightBadge || "",
            isSelected: c.isSelected,
            imageUrl: c.image,
          };
        });
        setEdits(initial);
      }
    } catch (err) {
      toast.error("Failed to load premium cards.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleField = (cardId, field, value) => {
    setEdits((prev) => ({ ...prev, [cardId]: { ...prev[cardId], [field]: value } }));
  };

  const handleImageFile = (cardId, file) => {
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setImageFiles((prev) => ({ ...prev, [cardId]: file }));
    setImagePreviews((prev) => ({ ...prev, [cardId]: preview }));
    setEdits((prev) => ({ ...prev, [cardId]: { ...prev[cardId], imageUrl: "" } }));
  };

  const handleSave = async (card) => {
    const e = edits[card._id];
    setSaving(card._id);
    try {
      const formData = new FormData();
      formData.append("name", e.name);
      formData.append("price", e.price);
      formData.append("durationMinutes", e.durationMinutes);
      formData.append("description", e.description);
      const featuresArr = e.features.split("\n").map((f) => f.trim()).filter(Boolean);
      formData.append("features", JSON.stringify(featuresArr));
      formData.append("highlightBadge", e.highlightBadge);
      formData.append("isSelected", e.isSelected ? "true" : "false");

      if (imageFiles[card._id]) {
        formData.append("imageFile", imageFiles[card._id]);
      } else if (e.imageUrl) {
        formData.append("imageUrl", e.imageUrl);
      }

      const res = await api.put(`/admin/premium-cards/${card._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        toast.success(`"${e.name}" updated successfully!`);
        setImageFiles((prev) => { const n = { ...prev }; delete n[card._id]; return n; });
        setImagePreviews((prev) => { const n = { ...prev }; delete n[card._id]; return n; });
        fetchCards();
      }
    } catch (err) {
      toast.error("Failed to save card. Please try again.");
    } finally {
      setSaving(null);
    }
  };

  const handleSeedReset = async () => {
    if (!window.confirm("Reset all 3 premium cards to default? This cannot be undone.")) return;
    try {
      const res = await api.post("/admin/premium-cards/seed");
      if (res.data.success) {
        toast.success("Premium cards reset to defaults!");
        fetchCards();
      }
    } catch (err) {
      toast.error("Failed to reset cards.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-neonGreen" size={36} />
      </div>
    );
  }

  return (
    <div className="space-y-8 font-body">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-widest text-white">
            Premium Cards
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Edit the 3 homepage premium package cards — title, price, description, features, badge &amp; image.
          </p>
        </div>
        <button
          onClick={handleSeedReset}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-900/30 border border-red-800 text-red-400 hover:bg-red-700 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
        >
          <RotateCcw size={14} /> Reset to Defaults
        </button>
      </div>

      {/* Cards Editor Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const e = edits[card._id] || {};
          const previewSrc = imagePreviews[card._id] || formatImageUrl(e.imageUrl || card.image);
          const isSaving = saving === card._id;

          return (
            <div
              key={card._id}
              className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Card Preview Image */}
              <div className="relative h-44 bg-arenaBlack overflow-hidden">
                {previewSrc ? (
                  <img src={previewSrc} alt={e.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600">
                    <ImageIcon size={40} />
                  </div>
                )}
                {e.highlightBadge && (
                  <span className="absolute top-3 right-3 bg-neonGreen text-arenaBlack text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    {e.highlightBadge}
                  </span>
                )}
                <span className="absolute top-3 left-3 bg-arenaBlack/70 text-neonGreen text-xs font-bold px-2 py-1 rounded-lg border border-neonGreen/30">
                  Card {idx + 1}
                </span>
              </div>

              {/* Form */}
              <div className="p-5 space-y-4 flex-1 flex flex-col">
                {/* Image Upload */}
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Card Image</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={e.imageUrl || ""}
                      onChange={(ev) => {
                        handleField(card._id, "imageUrl", ev.target.value);
                        setImageFiles((prev) => { const n = { ...prev }; delete n[card._id]; return n; });
                        setImagePreviews((prev) => { const n = { ...prev }; delete n[card._id]; return n; });
                      }}
                      placeholder="Paste image URL..."
                      className="flex-1 bg-arenaBlack border border-arenaMediumGrey text-white text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen placeholder-gray-600"
                    />
                    <button
                      type="button"
                      onClick={() => fileRefs.current[card._id]?.click()}
                      className="px-3 py-2 bg-neonGreen/10 border border-neonGreen text-neonGreen text-xs font-bold rounded-lg hover:bg-neonGreen hover:text-arenaBlack transition-all flex items-center gap-1"
                    >
                      <Upload size={13} /> Upload
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={(el) => (fileRefs.current[card._id] = el)}
                      onChange={(ev) => handleImageFile(card._id, ev.target.files[0])}
                    />
                  </div>
                  {imageFiles[card._id] && (
                    <p className="text-neonGreen text-xs">✓ File: {imageFiles[card._id].name}</p>
                  )}
                </div>

                {/* Title */}
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Card Title</label>
                  <input
                    type="text"
                    value={e.name || ""}
                    onChange={(ev) => handleField(card._id, "name", ev.target.value)}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey text-white text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen"
                  />
                </div>

                {/* Price + Duration */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Price (Rs.)</label>
                    <input
                      type="number"
                      value={e.price || ""}
                      onChange={(ev) => handleField(card._id, "price", ev.target.value)}
                      className="w-full bg-arenaBlack border border-arenaMediumGrey text-white text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Duration (min)</label>
                    <input
                      type="number"
                      value={e.durationMinutes || ""}
                      onChange={(ev) => handleField(card._id, "durationMinutes", ev.target.value)}
                      className="w-full bg-arenaBlack border border-arenaMediumGrey text-white text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen"
                    />
                  </div>
                </div>

                {/* Badge + isSelected */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Badge</label>
                    <select
                      value={e.highlightBadge || ""}
                      onChange={(ev) => handleField(card._id, "highlightBadge", ev.target.value)}
                      className="w-full bg-arenaBlack border border-arenaMediumGrey text-white text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen"
                    >
                      {BADGE_OPTIONS.map((b) => (
                        <option key={b} value={b}>{b || "— None —"}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Highlighted</label>
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        id={`sel-${card._id}`}
                        checked={e.isSelected || false}
                        onChange={(ev) => handleField(card._id, "isSelected", ev.target.checked)}
                        className="w-4 h-4 accent-neonGreen"
                      />
                      <label htmlFor={`sel-${card._id}`} className="text-xs text-gray-300">
                        Green border + "Selected Tier"
                      </label>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Description</label>
                  <textarea
                    rows={2}
                    value={e.description || ""}
                    onChange={(ev) => handleField(card._id, "description", ev.target.value)}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey text-white text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen resize-none"
                  />
                </div>

                {/* Features */}
                <div className="space-y-1 flex-1">
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    Features <span className="text-gray-600 normal-case font-normal">(one per line)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={e.features || ""}
                    onChange={(ev) => handleField(card._id, "features", ev.target.value)}
                    placeholder={"Standard Lane Access\nBasic Gear Provided\nLocker & Shower Access"}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey text-white text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-neonGreen resize-none placeholder-gray-700"
                  />
                </div>

                {/* Save Button */}
                <button
                  onClick={() => handleSave(card)}
                  disabled={isSaving}
                  className="w-full mt-auto py-2.5 bg-neonGreen text-arenaBlack font-black text-xs uppercase tracking-widest rounded-xl hover:shadow-glow transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isSaving ? (
                    <><Loader2 size={14} className="animate-spin" /> Saving...</>
                  ) : (
                    <><Save size={14} /> Save Card</>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Preview Note */}
      <div className="bg-neonGreen/5 border border-neonGreen/20 rounded-xl p-4 text-sm text-gray-400">
        <strong className="text-neonGreen">Live Preview:</strong> Changes saved above will immediately reflect on the homepage{" "}
        <a href="/" target="_blank" rel="noopener noreferrer" className="text-neonGreen underline hover:text-white">
          Premium Packages section
        </a>.
      </div>
    </div>
  );
};

export default AdminPremiumCards;
