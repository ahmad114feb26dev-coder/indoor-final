import React, { useEffect, useState, useRef } from "react";
import { adminApi } from "../services/adminApi";
import {
  FileText,
  Plus,
  Edit2,
  Trash2,
  X,
  Image as ImageIcon,
  ImagePlus,
  Table,
  Upload,
  Loader2,
  Link as LinkIcon,
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  Eye,
  Edit3,
  Save,
  CheckCircle,
  Clock,
  Tag,
  User,
  Sparkles,
  RefreshCw,
  Search,
} from "lucide-react";
import { toast } from "react-toastify";
import GalleryPickerModal from "../components/GalleryPickerModal";

const formatImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const generateSlug = (text) => {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const defaultFormState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  category: "Indoor Cricket",
  tags: "Indoor Cricket, Training, Lahore",
  author: "The Crease Team",
  status: "published",
};

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Modal & Tab State
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("editor"); // "editor" | "preview"
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [uploadingPc, setUploadingPc] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isAutoSlug, setIsAutoSlug] = useState(true);

  const fileInputRef = useRef(null);
  const inlineFileInputRef = useRef(null);
  const editorRef = useRef(null);
  const [uploadingInline, setUploadingInline] = useState(false);

  const [form, setForm] = useState(defaultFormState);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("All");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("All");

  const filteredBlogs = blogs.filter((blog) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      term === "" ||
      (blog.title && blog.title.toLowerCase().includes(term)) ||
      (blog.excerpt && blog.excerpt.toLowerCase().includes(term)) ||
      (blog.author && blog.author.toLowerCase().includes(term)) ||
      (blog.category && blog.category.toLowerCase().includes(term)) ||
      (Array.isArray(blog.tags) && blog.tags.some((t) => t.toLowerCase().includes(term)));

    const matchesCategory =
      selectedCategoryFilter === "All" || blog.category === selectedCategoryFilter;

    const matchesStatus =
      selectedStatusFilter === "All" || blog.status === selectedStatusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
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

  // Title change with auto-slug handler
  const handleTitleChange = (e) => {
    const val = e.target.value;
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: isAutoSlug ? generateSlug(val) : prev.slug,
    }));
  };

  // Manual slug change
  const handleSlugChange = (e) => {
    setIsAutoSlug(false);
    setForm((prev) => ({ ...prev, slug: generateSlug(e.target.value) }));
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setIsAutoSlug(true);
    setActiveTab("editor");

    // Check for saved local draft
    const savedDraft = localStorage.getItem("admin_blog_draft");
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        if (parsed.title || parsed.content) {
          if (window.confirm("You have an unsaved draft saved locally. Would you like to restore it?")) {
            setForm(parsed);
            setShowModal(true);
            return;
          }
        }
      } catch (err) {}
    }

    setForm(defaultFormState);
    setShowModal(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingId(blog._id);
    setIsAutoSlug(false);
    setActiveTab("editor");
    setForm({
      title: blog.title || "",
      slug: blog.slug || generateSlug(blog.title || ""),
      excerpt: blog.excerpt || "",
      content: blog.content || "",
      coverImage: blog.coverImage || blog.imageUrl || "",
      category: blog.category || "Indoor Cricket",
      tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : blog.tags || "",
      author: blog.author || "The Crease Team",
      status: blog.status || "published",
    });
    setShowModal(true);
  };

  // Save local draft in localStorage
  const handleSaveLocalDraft = () => {
    localStorage.setItem("admin_blog_draft", JSON.stringify(form));
    toast.info("Draft saved to browser storage!");
  };

  // Upload image from PC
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
        toast.success("Cover image uploaded from PC!");
        setForm((prev) => ({ ...prev, coverImage: formatImageUrl(res.data.imageUrl) }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload image");
    } finally {
      setUploadingPc(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Upload inline image from device into article content body
  const handleInlinePcImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("caption", file.name.replace(/\.[^/.]+$/, ""));
    formData.append("category", "Arena Facility");

    setUploadingInline(true);
    try {
      const res = await adminApi.uploadGalleryImage(formData);
      if (res.success) {
        const fullUrl = formatImageUrl(res.data.imageUrl);
        insertFormatting(`\n<img src="${fullUrl}" alt="${file.name.replace(/\.[^/.]+$/, "")}" />\n`);
        toast.success("Image uploaded from device and inserted into article!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload image from device");
    } finally {
      setUploadingInline(false);
      if (inlineFileInputRef.current) inlineFileInputRef.current.value = "";
    }
  };

  // Rich Text Editor formatting helper
  const insertFormatting = (syntaxStart, syntaxEnd = "") => {
    const textarea = editorRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = form.content;
    const selectedText = currentText.substring(start, end);

    let newText = "";
    if (selectedText) {
      newText =
        currentText.substring(0, start) +
        syntaxStart +
        selectedText +
        syntaxEnd +
        currentText.substring(end);
    } else {
      newText = currentText.substring(0, start) + syntaxStart + syntaxEnd + currentText.substring(end);
    }

    setForm((prev) => ({ ...prev, content: newText }));
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + syntaxStart.length,
        end + syntaxStart.length
      );
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Please fill in both Article Title and Article Content");
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || generateSlug(form.title),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      coverImage: form.coverImage.trim(),
      category: form.category,
      tags: typeof form.tags === "string" ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : form.tags,
      author: form.author.trim() || "The Crease Team",
      status: form.status,
    };

    setSaving(true);
    try {
      if (editingId) {
        const res = await adminApi.updateBlog(editingId, payload);
        if (res.success) toast.success("Article updated successfully!");
      } else {
        const res = await adminApi.createBlog(payload);
        if (res.success) toast.success("Article published successfully!");
      }
      localStorage.removeItem("admin_blog_draft");
      setShowModal(false);
      fetchBlogs();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save article");
    } finally {
      setSaving(false);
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
      {/* Top Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ CMS CONTENT MANAGER ]</span>
          <h1 className="font-display text-4xl uppercase tracking-wider text-white">
            BLOG & <span className="text-neonGreen">ARTICLES</span>
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-neonGreen text-arenaBlack font-extrabold text-xs uppercase tracking-wider rounded-xl hover:shadow-glow hover:scale-105 transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Create New Article
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-arenaDarkGrey p-4 rounded-2xl border border-arenaMediumGrey flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
        {/* Search Input Bar */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-3 text-gray-400" size={18} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles by title, author, or tags..."
            className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl pl-10 pr-9 py-2.5 text-white focus:border-neonGreen focus:outline-none text-xs font-medium"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-3 text-gray-400 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filter Dropdowns & Pills */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3 py-2 text-xs font-bold text-gray-200 focus:border-neonGreen focus:outline-none cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Indoor Cricket">Indoor Cricket</option>
            <option value="Rules & Guides">Rules & Guides</option>
            <option value="Badminton">Badminton</option>
            <option value="Training & Fitness">Training & Fitness</option>
            <option value="Facility News">Facility News</option>
          </select>

          {/* Status Filter Toggle Pills */}
          <div className="flex bg-arenaBlack p-1 rounded-xl border border-arenaMediumGrey text-xs font-bold">
            {["All", "published", "draft"].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatusFilter(st)}
                className={`px-3 py-1 rounded-lg capitalize transition-all ${
                  selectedStatusFilter === st
                    ? "bg-neonGreen text-arenaBlack shadow-md font-extrabold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid List of Blogs */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Articles...
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey text-gray-400 space-y-2">
          <p className="font-bold text-white text-base">No matching articles found</p>
          <p className="text-xs">
            {searchTerm ? `No articles matching "${searchTerm}"` : "No articles written in this section."}
          </p>
          {(searchTerm || selectedCategoryFilter !== "All" || selectedStatusFilter !== "All") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategoryFilter("All");
                setSelectedStatusFilter("All");
              }}
              className="mt-2 px-4 py-1.5 bg-arenaBlack border border-neonGreen text-neonGreen font-bold rounded-xl text-xs hover:bg-neonGreen hover:text-arenaBlack transition-all"
            >
              Reset Search & Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => {
            const blogCover = formatImageUrl(blog.coverImage || blog.imageUrl);
            return (
              <div
                key={blog._id}
                className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden flex flex-col justify-between hover:border-neonGreen/60 transition-all group shadow-xl"
              >
                {/* Top Image Banner */}
                {blogCover && (
                  <div className="h-44 overflow-hidden relative bg-arenaBlack">
                    <img
                      src={blogCover}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-3 right-3 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md ${
                        blog.status === "published"
                          ? "bg-neonGreen text-arenaBlack"
                          : "bg-amber-500 text-arenaBlack"
                      }`}
                    >
                      {blog.status || "published"}
                    </span>
                  </div>
                )}

                {/* Content Details */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-neonGreen">
                      <span>{blog.category || "Indoor Cricket"}</span>
                      <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold uppercase text-white leading-tight group-hover:text-neonGreen transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    {blog.excerpt && (
                      <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed italic">
                        "{blog.excerpt}"
                      </p>
                    )}
                  </div>

                  {/* Footer Author & Actions */}
                  <div className="pt-3 border-t border-arenaMediumGrey flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                      <User size={12} className="text-neonGreen" /> {blog.author || "The Crease Team"}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEdit(blog)}
                        className="p-2 bg-arenaBlack text-gray-300 hover:text-neonGreen rounded-lg text-xs font-semibold border border-arenaMediumGrey transition-colors"
                        title="Edit Article"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(blog._id)}
                        className="p-2 bg-red-950/40 text-red-400 border border-red-800/60 rounded-lg text-xs font-semibold hover:bg-red-600 hover:text-white transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE / EDIT ARTICLE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-arenaDarkGrey border border-neonGreen/80 rounded-2xl w-full max-w-4xl p-6 space-y-6 relative shadow-glow-lg my-8 max-h-[92vh] flex flex-col">
            
            {/* Modal Top Header */}
            <div className="flex items-center justify-between border-b border-arenaMediumGrey pb-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-arenaBlack border border-neonGreen flex items-center justify-center text-neonGreen shadow-glow">
                  <FileText size={20} />
                </div>
                <div>
                  <h2 className="font-display text-2xl uppercase tracking-wide text-white">
                    {editingId ? "Edit Blog Article" : "Create New Blog Article"}
                  </h2>
                  <span className="text-[11px] text-neonGreen font-mono uppercase">
                    WYSIWYG Rich Text Content Editor
                  </span>
                </div>
              </div>

              {/* Header Right Actions */}
              <div className="flex items-center gap-3">
                {/* Editor Mode vs Live Preview Mode Tabs */}
                <div className="flex items-center bg-arenaBlack p-1 rounded-xl border border-arenaMediumGrey">
                  <button
                    type="button"
                    onClick={() => setActiveTab("editor")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === "editor"
                        ? "bg-neonGreen text-arenaBlack shadow-glow"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Edit3 size={14} /> Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("preview")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === "preview"
                        ? "bg-neonGreen text-arenaBlack shadow-glow"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Eye size={14} /> Live Preview
                  </button>
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-arenaBlack"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            {/* Modal Body Container */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-5">
              {activeTab === "editor" ? (
                <form onSubmit={handleSubmit} id="blog-form" className="space-y-5 text-xs">
                  {/* Title & Slug */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-200 font-bold mb-1">Article Title (H1) *</label>
                      <input
                        type="text"
                        required
                        value={form.title}
                        onChange={handleTitleChange}
                        placeholder="What Is Indoor Cricket, Exactly?"
                        className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3.5 py-2.5 text-white font-medium focus:border-neonGreen focus:outline-none text-sm"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-gray-200 font-bold">URL Slug *</label>
                        <button
                          type="button"
                          onClick={() => {
                            setIsAutoSlug(true);
                            setForm((prev) => ({ ...prev, slug: generateSlug(prev.title) }));
                          }}
                          className="text-[10px] text-neonGreen font-mono hover:underline flex items-center gap-1"
                        >
                          <RefreshCw size={10} /> Auto-Generate
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        value={form.slug}
                        onChange={handleSlugChange}
                        placeholder="what-is-indoor-cricket-exactly"
                        className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3.5 py-2.5 text-neonGreen font-mono text-xs focus:border-neonGreen focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* COVER IMAGE UPLOADER */}
                  <div className="bg-arenaBlack p-4 rounded-2xl border border-arenaMediumGrey space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="block text-neonGreen font-mono text-xs uppercase font-bold tracking-wider">
                        Featured Cover Image
                      </label>
                      <span className="text-[10px] text-gray-400 font-mono">Upload from PC or pick from arena gallery</span>
                    </div>

                    {previewCover && (
                      <div className="h-40 rounded-xl overflow-hidden relative border border-arenaMediumGrey shadow-md">
                        <img src={previewCover} alt="Cover Preview" className="w-full h-full object-cover" />
                      </div>
                    )}

                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-3 text-gray-500" size={14} />
                      <input
                        type="text"
                        value={form.coverImage}
                        onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                        placeholder="https://images.unsplash.com/... or /uploads/..."
                        className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-xl pl-9 pr-3.5 py-2.5 text-white focus:border-neonGreen focus:outline-none text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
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
                        className="py-2.5 px-4 rounded-xl text-xs font-bold bg-arenaDarkGrey text-white border border-neonGreen/80 hover:bg-neonGreen hover:text-arenaBlack transition-all flex items-center justify-center gap-2 shadow-glow disabled:opacity-50"
                      >
                        {uploadingPc ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                        {uploadingPc ? "Uploading..." : "Upload Photo from PC"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowGalleryPicker(true)}
                        className="py-2.5 px-4 rounded-xl text-xs font-bold bg-neonGreen text-arenaBlack border border-neonGreen hover:shadow-glow flex items-center justify-center gap-2"
                      >
                        <ImageIcon size={16} /> Pick from Gallery
                      </button>
                    </div>
                  </div>

                  {/* Excerpt / Meta Description */}
                  <div>
                    <label className="block text-gray-200 font-bold mb-1">
                      Meta Description / Excerpt (SEO Summary) *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={form.excerpt}
                      onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                      placeholder="Indoor cricket is a fast-paced game played inside a fully enclosed net court. Learn about rules, team sizes, and equipment..."
                      className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl p-3 text-white focus:border-neonGreen focus:outline-none leading-relaxed text-xs"
                    />
                  </div>

                  {/* WYSIWYG RICH TEXT EDITOR TOOLBAR + TEXTAREA */}
                  <div className="space-y-2">
                    <label className="block text-gray-200 font-bold">
                      Full Article Body Content (Rich Text Format) *
                    </label>

                    {/* Formatting Toolbar */}
                    <div className="bg-arenaBlack border border-arenaMediumGrey rounded-t-xl p-2 flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => insertFormatting("<h1>", "</h1>")}
                        className="px-2.5 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold flex items-center gap-1 transition-colors"
                        title="Add Heading 1 (H1)"
                      >
                        <Heading1 size={14} /> H1
                      </button>

                      <button
                        type="button"
                        onClick={() => insertFormatting("<h2>", "</h2>")}
                        className="px-2.5 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold flex items-center gap-1 transition-colors"
                        title="Add Heading 2 (H2)"
                      >
                        <Heading2 size={14} /> H2
                      </button>

                      <button
                        type="button"
                        onClick={() => insertFormatting("<h3>", "</h3>")}
                        className="px-2.5 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold flex items-center gap-1 transition-colors"
                        title="Add Heading 3 (H3)"
                      >
                        <Heading3 size={14} /> H3
                      </button>

                      <div className="h-4 w-px bg-arenaMediumGrey mx-1" />

                      <button
                        type="button"
                        onClick={() => insertFormatting("<strong>", "</strong>")}
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors"
                        title="Bold Text (Team size: ...)"
                      >
                        <Bold size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => insertFormatting("<em>", "</em>")}
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors"
                        title="Italic Text"
                      >
                        <Italic size={14} />
                      </button>

                      <div className="h-4 w-px bg-arenaMediumGrey mx-1" />

                      <button
                        type="button"
                        onClick={() => insertFormatting("<ul>\n  <li>", "</li>\n  <li>Second point</li>\n</ul>")}
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors"
                        title="Bulleted List"
                      >
                        <List size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => insertFormatting("<ol>\n  <li>", "</li>\n  <li>Second step</li>\n</ol>")}
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors"
                        title="Numbered List"
                      >
                        <ListOrdered size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => insertFormatting("<blockquote>", "</blockquote>")}
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors"
                        title="Blockquote"
                      >
                        <Quote size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => insertFormatting("<hr />\n")}
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors"
                        title="Horizontal Divider"
                      >
                        ―
                      </button>

                      <div className="h-4 w-px bg-arenaMediumGrey mx-1" />

                      {/* Create Table Button */}
                      <button
                        type="button"
                        onClick={() =>
                          insertFormatting(
                            `\n<table>\n  <thead>\n    <tr>\n      <th>Feature / Rule</th>\n      <th>Indoor Cricket</th>\n      <th>Outdoor Cricket</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Players per team</strong></td>\n      <td>6 to 8 players</td>\n      <td>11 players</td>\n    </tr>\n    <tr>\n      <td><strong>Match duration</strong></td>\n      <td>60 to 90 minutes</td>\n      <td>3 to 7 hours</td>\n    </tr>\n  </tbody>\n</table>\n`
                          )
                        }
                        className="px-2 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors flex items-center gap-1"
                        title="Insert Data Table"
                      >
                        <Table size={14} />
                      </button>

                      {/* Hidden file input for uploading inline article images from device/PC */}
                      <input
                        type="file"
                        ref={inlineFileInputRef}
                        onChange={handleInlinePcImageUpload}
                        accept="image/*"
                        className="hidden"
                      />

                      {/* Insert Inline Image from Device/PC Button */}
                      <button
                        type="button"
                        disabled={uploadingInline}
                        onClick={() => inlineFileInputRef.current && inlineFileInputRef.current.click()}
                        className="px-2.5 py-1 bg-arenaDarkGrey hover:bg-neonGreen hover:text-arenaBlack text-gray-300 rounded text-xs font-bold transition-colors flex items-center gap-1.5 disabled:opacity-50"
                        title="Upload & Insert Photo from PC / Device"
                      >
                        {uploadingInline ? <Loader2 size={14} className="animate-spin text-neonGreen" /> : <ImagePlus size={14} />}
                        <span>{uploadingInline ? "Uploading..." : "Device Photo"}</span>
                      </button>
                    </div>

                    <textarea
                      ref={editorRef}
                      rows={10}
                      required
                      value={form.content}
                      onChange={(e) => setForm({ ...form, content: e.target.value })}
                      placeholder={`<h2>What Is Indoor Cricket, Exactly?</h2>\n<p>Indoor cricket is a fast-paced variation of cricket played inside a tensioned net arena...</p>\n\n<h3>Key Match Rules</h3>\n<ul>\n  <li><strong>Team size:</strong> 6 to 8 players per side.</li>\n  <li><strong>Innings length:</strong> 8 to 12 overs per innings.</li>\n</ul>`}
                      className="w-full bg-arenaBlack border border-t-0 border-arenaMediumGrey rounded-b-xl p-3.5 text-white font-mono text-xs focus:border-neonGreen focus:outline-none leading-relaxed"
                    />
                  </div>

                  {/* Metadata Fields: Category, Tags, Author, Status */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-arenaMediumGrey">
                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Category</label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                      >
                        <option value="Indoor Cricket">Indoor Cricket</option>
                        <option value="Rules & Guides">Rules & Guides</option>
                        <option value="Badminton">Badminton</option>
                        <option value="Training & Fitness">Training & Fitness</option>
                        <option value="Facility News">Facility News</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Tags (Comma-separated)</label>
                      <input
                        type="text"
                        value={form.tags}
                        onChange={(e) => setForm({ ...form, tags: e.target.value })}
                        placeholder="Cricket, Rules, Lahore"
                        className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Author Name</label>
                      <input
                        type="text"
                        value={form.author}
                        onChange={(e) => setForm({ ...form, author: e.target.value })}
                        placeholder="The Crease Team"
                        className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-300 font-bold mb-1">Publish Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-xl px-3 py-2 text-white focus:border-neonGreen focus:outline-none"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>
                </form>
              ) : (
                /* LIVE PREVIEW TAB MODE */
                <div className="space-y-8 bg-arenaBlack p-6 rounded-2xl border border-arenaMediumGrey text-left">
                  {/* Article Title */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-neonGreen">
                      <span>[{form.category.toUpperCase()}]</span>
                      <span>•</span>
                      <span>By {form.author}</span>
                    </div>
                    <h1 className="font-display text-4xl uppercase tracking-wider text-white font-black leading-tight">
                      {form.title || "Untitled Article Title"}
                    </h1>
                  </div>

                  {/* Featured Image */}
                  {previewCover && (
                    <div className="rounded-2xl overflow-hidden border border-arenaMediumGrey h-72">
                      <img src={previewCover} alt={form.title} className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Excerpt Box */}
                  {form.excerpt && (
                    <div className="bg-arenaDarkGrey p-5 rounded-xl border-l-4 border-neonGreen border-y border-r border-arenaMediumGrey">
                      <p className="text-base font-semibold text-white italic">{form.excerpt}</p>
                    </div>
                  )}

                  {/* Formatted HTML Body Rendering */}
                  <div className="p-6 bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey">
                    <div
                      className="prose-blog"
                      dangerouslySetInnerHTML={{
                        __html: form.content || "<p>Start writing article content to see live preview...</p>",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Action Footer */}
            <div className="pt-4 border-t border-arenaMediumGrey flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={handleSaveLocalDraft}
                className="px-4 py-2 bg-arenaBlack text-gray-300 hover:text-white rounded-xl text-xs font-bold border border-arenaMediumGrey flex items-center gap-1.5"
              >
                <Save size={14} className="text-neonGreen" /> Save Local Draft
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 bg-arenaBlack text-gray-400 hover:text-white rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="blog-form"
                  disabled={saving}
                  className="px-6 py-2.5 bg-neonGreen text-arenaBlack font-extrabold text-xs uppercase tracking-wider rounded-xl hover:shadow-glow hover:scale-105 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Publish Article"}
                </button>
              </div>
            </div>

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
