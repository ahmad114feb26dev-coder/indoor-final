import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { Sliders, Save, Image as ImageIcon, Star, ArrowRight, BarChart3 } from "lucide-react";
import { toast } from "react-toastify";
import GalleryPickerModal from "../components/GalleryPickerModal";

const presetBgImages = [
  { name: "Stadium Floodlights", url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop" },
  { name: "Cricket Action Turf", url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2000&auto=format&fit=crop" },
  { name: "Badminton Court Lights", url: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2000&auto=format&fit=crop" },
  { name: "Bowling Lane Pitch", url: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=2000&auto=format&fit=crop" },
];

const defaultStats = [
  { value: "12", label: "Pro Turf Lanes", sublabel: "Professional-grade lanes designed for every game and every skill level." },
  { value: "24/7", label: "Open Access", sublabel: "Your game, your time—play whenever inspiration strikes." },
  { value: "4.9", label: "Player Rating", sublabel: "A top-rated destination where players keep coming back." },
];

const formatImageUrl = (url) => {
  if (!url) return presetBgImages[0].url;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const AdminHero = () => {
  const [badgeText, setBadgeText] = useState("Premium Indoor Cricket Experience");
  const [titleLine1, setTitleLine1] = useState("STEP UP TO");
  const [titleLine2, setTitleLine2] = useState("THE CREASE");
  const [description, setDescription] = useState(
    "State-of-the-art turf, stadium-grade lighting, and instant slot booking. Train, compete, and play your best game any hour of the day."
  );
  const [bgImage, setBgImage] = useState(presetBgImages[0].url);
  const [bgFile, setBgFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);

  // 3 Hero Stat Cards State
  const [stats, setStats] = useState(defaultStats);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getHero();
      if (res.success && res.data) {
        if (res.data.badgeText) setBadgeText(res.data.badgeText);
        if (res.data.titleLine1) setTitleLine1(res.data.titleLine1);
        if (res.data.titleLine2) setTitleLine2(res.data.titleLine2);
        if (res.data.description) setDescription(res.data.description);
        if (res.data.bgImage) setBgImage(res.data.bgImage);
        if (res.data.stats && res.data.stats.length === 3) {
          setStats(res.data.stats);
        }
      }
    } catch (err) {
      toast.error("Failed to load hero settings");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBgFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleStatChange = (index, field, value) => {
    const updated = [...stats];
    updated[index][field] = value;
    setStats(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("badgeText", badgeText);
      formData.append("titleLine1", titleLine1);
      formData.append("titleLine2", titleLine2);
      formData.append("description", description);
      formData.append("stats", JSON.stringify(stats));

      if (bgFile) {
        formData.append("bgImageFile", bgFile);
      } else {
        formData.append("bgImage", bgImage);
      }

      const res = await adminApi.updateHero(formData);
      if (res.success) {
        toast.success("Hero section & Stat cards updated successfully!");
        fetchHeroData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save Hero section");
    } finally {
      setSaving(false);
    }
  };

  const previewDisplayBg = filePreview || formatImageUrl(bgImage);

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ HOMEPAGE SUITE ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            HERO SECTION <span className="text-neonGreen">MANAGER</span>
          </h1>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="px-6 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Save size={18} /> {saving ? "Saving Changes..." : "Save Hero Settings"}
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Hero Configuration...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Controls */}
          <div className="lg:col-span-7 bg-arenaDarkGrey border border-arenaMediumGrey p-6 rounded-2xl space-y-5">
            <h2 className="font-display text-xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <Sliders size={20} className="text-neonGreen" /> Edit Hero Section Content
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Badge Text */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Top Pill Badge Text</label>
                <input
                  type="text"
                  required
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  placeholder="Premium Indoor Cricket Experience"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2.5 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              {/* Title Line 1 & Line 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Heading Line 1 (White)</label>
                  <input
                    type="text"
                    required
                    value={titleLine1}
                    onChange={(e) => setTitleLine1(e.target.value)}
                    placeholder="STEP UP TO"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2.5 text-white font-display font-bold text-sm uppercase focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Heading Line 2 (Neon Green)</label>
                  <input
                    type="text"
                    required
                    value={titleLine2}
                    onChange={(e) => setTitleLine2(e.target.value)}
                    placeholder="THE CREASE"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2.5 text-neonGreen font-display font-bold text-sm uppercase focus:border-neonGreen focus:outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Subheading Paragraph Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="State-of-the-art turf, stadium-grade lighting..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-3 text-white focus:border-neonGreen focus:outline-none leading-relaxed"
                />
              </div>

              {/* EDIT 3 HERO STAT CARDS */}
              <div className="bg-arenaBlack p-4 rounded-xl border border-arenaMediumGrey space-y-4">
                <span className="text-[11px] font-mono text-neonGreen font-bold uppercase tracking-wider block flex items-center gap-1.5 border-b border-arenaMediumGrey pb-2">
                  <BarChart3 size={16} /> 3 Hero Stat Highlight Cards
                </span>

                <div className="space-y-3">
                  {stats.map((st, idx) => (
                    <div key={idx} className="bg-arenaDarkGrey p-3 rounded-lg border border-arenaMediumGrey space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-neonGreen uppercase">
                          Stat Card #{idx + 1}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="block text-gray-400 text-[9px] mb-0.5">Big Number / Value</label>
                          <input
                            type="text"
                            required
                            value={st.value}
                            onChange={(e) => handleStatChange(idx, "value", e.target.value)}
                            placeholder="12"
                            className="w-full bg-arenaBlack border border-arenaMediumGrey rounded p-1.5 text-neonGreen font-display font-bold text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-400 text-[9px] mb-0.5">Title Label</label>
                          <input
                            type="text"
                            required
                            value={st.label}
                            onChange={(e) => handleStatChange(idx, "label", e.target.value)}
                            placeholder="Pro Turf Lanes"
                            className="w-full bg-arenaBlack border border-arenaMediumGrey rounded p-1.5 text-white font-semibold text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-400 text-[9px] mb-0.5">Subtitle Description</label>
                          <input
                            type="text"
                            required
                            value={st.sublabel}
                            onChange={(e) => handleStatChange(idx, "sublabel", e.target.value)}
                            placeholder="Professional-grade lanes..."
                            className="w-full bg-arenaBlack border border-arenaMediumGrey rounded p-1.5 text-gray-300 text-[10px]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Background Image Upload / URL / GALLERY PICKER Selection */}
              <div className="bg-arenaBlack p-4 rounded-xl border border-arenaMediumGrey space-y-3">
                <span className="text-[11px] font-mono text-neonGreen font-bold uppercase tracking-wider block flex items-center gap-1.5">
                  <ImageIcon size={14} /> Hero Background Image Source
                </span>

                <button
                  type="button"
                  onClick={() => setShowGalleryPicker(true)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-neonGreen text-arenaBlack border border-neonGreen hover:shadow-glow flex items-center justify-center gap-2 shadow-glow"
                >
                  <ImageIcon size={16} /> Pick Image from Uploaded Media Gallery
                </button>

                {/* Option 1: File Upload */}
                <div className="pt-2">
                  <label className="block text-gray-300 text-[11px] font-semibold mb-1">Option 1: Upload File from Device</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg p-2 text-gray-300 focus:border-neonGreen focus:outline-none"
                  />
                </div>

                <div className="text-center text-gray-500 font-mono text-[10px] uppercase font-bold">- OR -</div>

                {/* Option 2: Image URL & Quick Presets */}
                <div>
                  <label className="block text-gray-300 text-[11px] font-semibold mb-1">Option 2: Paste Image URL or Pick Preset</label>
                  <input
                    type="text"
                    value={bgImage}
                    onChange={(e) => {
                      setBgImage(e.target.value);
                      setBgFile(null);
                      setFilePreview(null);
                    }}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />

                  <div className="pt-2">
                    <span className="text-[10px] text-gray-400 block mb-1">Quick Select Background Preset:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {presetBgImages.map((p) => (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => {
                            setBgImage(p.url);
                            setBgFile(null);
                            setFilePreview(null);
                          }}
                          className={`px-3 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                            bgImage === p.url && !bgFile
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
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center justify-center gap-2"
                >
                  <Save size={18} /> {saving ? "Saving Changes..." : "Save & Publish Hero Section"}
                </button>
              </div>
            </form>
          </div>

          {/* Live Preview Pane */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <Star size={20} className="text-neonGreen fill-neonGreen" /> Live Hero Preview
            </h2>

            <div className="bg-arenaBlack border border-neonGreen rounded-2xl overflow-hidden relative min-h-[460px] p-6 flex flex-col justify-center space-y-4 shadow-glow-lg">
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={previewDisplayBg}
                  alt="Hero Preview Background"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = presetBgImages[0].url;
                  }}
                  className="w-full h-full object-cover opacity-40 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-arenaBlack via-arenaBlack/90 to-arenaBlack/40" />
              </div>

              <div className="relative z-10 space-y-4">
                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-arenaDarkGrey/80 border border-arenaMediumGrey text-neonGreen text-[10px] font-semibold tracking-wide">
                  <Star size={12} className="fill-neonGreen text-neonGreen" />
                  <span>{badgeText || "Badge Text"}</span>
                </div>

                {/* Headings */}
                <div className="space-y-0.5">
                  <h3 className="font-display text-3xl font-black uppercase text-white leading-none">
                    {titleLine1 || "STEP UP TO"}
                  </h3>
                  <h3 className="font-display text-3xl font-black uppercase text-neonGreen leading-none drop-shadow-[0_0_15px_rgba(58,229,127,0.65)]">
                    {titleLine2 || "THE CREASE"}
                  </h3>
                </div>

                {/* Paragraph */}
                <p className="text-gray-300 text-xs leading-relaxed max-w-sm">
                  {description || "State-of-the-art turf, stadium-grade lighting..."}
                </p>

                {/* Buttons */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="px-4 py-2 rounded-full bg-neonGreen text-arenaBlack font-bold text-xs flex items-center gap-1 shadow-glow">
                    Book Slot <ArrowRight size={12} />
                  </span>
                  <span className="px-4 py-2 rounded-full bg-arenaDarkGrey border border-arenaMediumGrey text-white font-bold text-xs">
                    View Gallery
                  </span>
                </div>

                {/* Stat Cards Live Preview */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-arenaMediumGrey/60">
                  {stats.map((st, i) => (
                    <div key={i} className="bg-arenaDarkGrey/90 border border-arenaMediumGrey rounded-lg p-2 text-center">
                      <div className="font-display font-black text-neonGreen text-base drop-shadow-glow">{st.value}</div>
                      <div className="font-display font-bold text-[9px] text-white uppercase truncate">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Image Picker Modal */}
      <GalleryPickerModal
        isOpen={showGalleryPicker}
        onClose={() => setShowGalleryPicker(false)}
        onSelectImage={(url) => {
          setBgImage(url);
          setBgFile(null);
          setFilePreview(null);
        }}
      />
    </div>
  );
};

export default AdminHero;
