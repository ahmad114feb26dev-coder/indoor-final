import React, { useEffect, useState, useRef } from "react";
import { adminApi } from "../services/adminApi";
import { FileText, Plus, Edit2, Trash2, X, Image as ImageIcon, Upload, Loader2, Link as LinkIcon } from "lucide-react";
import { toast } from "react-toastify";
import GalleryPickerModal from "../components/GalleryPickerModal";

const formatImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [uploadingPc, setUploadingPc] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    coverImage: "",
    author: "The Crease Team",
    tags: "Cricket, Training, Lahore",
    status: "published",
  });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getBlogs();
      if (res.success) setBlogs(res.data);
    } catch (err) {
      toast.error("Failed to load blog posts");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: "",
      excerpt: "",
      content: "",
      coverImage: "",
      author: "The Crease Team",
      tags: "Cricket, Training, Lahore",
      status: "published",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingId(blog._id);
    setForm({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      coverImage: blog.coverImage || "",
      author: blog.author || "The Crease Team",
      tags: blog.tags ? blog.tags.join(", ") : "",
      status: blog.status || "published",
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
        toast.success("Image uploaded from PC successfully!");
        setForm((prev) => ({ ...prev, coverImage: formatImageUrl(res.data.imageUrl) }));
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
      title: form.title,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      author: form.author,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      status: form.status,
    };

    try {
      if (editingId) {
        const res = await adminApi.updateBlog(editingId, payload);
        if (res.success) toast.success("Blog article updated!");
      } else {
        const res = await adminApi.createBlog(payload);
        if (res.success) toast.success("Blog article published!");
      }
      setShowModal(false);
      fetchBlogs();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await adminApi.deleteBlog(id);
      if (res.success) {
        toast.success(res.message);
        fetchBlogs();
      }
    } catch (err) {
      toast.error("Failed to delete blog post");
    }
  };

  const previewCover = formatImageUrl(form.coverImage);

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ CMS CONTENT ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            BLOG & <span className="text-neonGreen">ARTICLES</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-neonGreen text-arenaBlack font-bold text-sm rounded-xl hover:shadow-glow transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Create New Article
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Articles...
        </div>
      ) : blogs.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
          No articles written yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-neonGreen/60 transition-all"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-display text-2xl uppercase text-white leading-snug">{blog.title}</h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      blog.status === "published"
                        ? "bg-neonGreen/20 text-neonGreen border border-neonGreen/40"
                        : "bg-yellow-900/40 text-yellow-400 border border-yellow-800"
                    }`}
                  >
                    {blog.status}
                  </span>
                </div>

                <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">{blog.excerpt}</p>

                <div className="text-[11px] text-gray-400 font-mono">
                  Author: <span className="text-white">{blog.author}</span> • Posted: {new Date(blog.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-arenaMediumGrey">
                <button
                  onClick={() => handleOpenEdit(blog)}
                  className="px-3 py-1.5 bg-arenaBlack text-gray-300 hover:text-neonGreen rounded-lg text-xs font-semibold flex items-center gap-1 border border-arenaMediumGrey"
                >
                  <Edit2 size={14} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(blog._id)}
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
          <div className="bg-arenaDarkGrey border border-neonGreen rounded-2xl w-full max-w-lg p-6 space-y-4 relative shadow-glow-lg max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-2xl uppercase text-white border-b border-arenaMediumGrey pb-2 flex items-center gap-2">
              <FileText className="text-neonGreen" size={22} />
              {editingId ? "Edit Article" : "Create New Article"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Mastering the Tape-Ball Bounce in Indoor Nets"
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              {/* COVER IMAGE WITH PC UPLOAD + GALLERY PICKER BUTTONS */}
              <div className="bg-arenaBlack p-3 rounded-xl border border-arenaMediumGrey space-y-3">
                <label className="block text-neonGreen font-mono text-[11px] uppercase font-bold tracking-wider">
                  Article Cover Image
                </label>
                
                {previewCover && (
                  <div className="h-32 rounded-lg overflow-hidden relative border border-arenaMediumGrey">
                    <img src={previewCover} alt="Cover Preview" className="w-full h-full object-cover" />
                  </div>
                )}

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
                <label className="block text-gray-300 font-semibold mb-1">Short Excerpt *</label>
                <input
                  type="text"
                  required
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  placeholder="Key summary points..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Full Article Content *</label>
                <textarea
                  rows={5}
                  required
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  placeholder="Write the full blog post content here..."
                  className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg p-2.5 text-white focus:border-neonGreen focus:outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Author Name</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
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
                  {editingId ? "Save Changes" : "Publish Article"}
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

export default AdminBlogs;
