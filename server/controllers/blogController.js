const Blog = require("../models/Blog");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Get published blogs (public)
// @route   GET /api/blogs
// @access  Public
exports.getPublishedBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({ status: "published" }).sort({ publishedAt: -1 });
  res.status(200).json({ success: true, count: blogs.length, data: blogs });
});

// @desc    Get single blog by slug (public)
// @route   GET /api/blogs/:slug
// @access  Public
exports.getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug, status: "published" });
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog post not found" });
  }
  res.status(200).json({ success: true, data: blog });
});

// ADMIN CONTROLLERS
exports.getAllBlogsAdmin = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({}).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: blogs.length, data: blogs });
});

exports.createBlog = asyncHandler(async (req, res) => {
  const { title, excerpt, content, coverImage, author, tags, status } = req.body;

  const slug = title
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "") + "-" + Date.now();

  const blog = await Blog.create({
    title,
    slug,
    excerpt,
    content,
    coverImage,
    author: author || "The Crease Team",
    tags: Array.isArray(tags) ? tags : tags ? tags.split(",").map((t) => t.trim()) : [],
    status: status || "published",
  });

  res.status(201).json({ success: true, data: blog });
});

exports.updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog post not found" });
  }

  res.status(200).json({ success: true, data: blog });
});

exports.deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog post not found" });
  }
  res.status(200).json({ success: true, message: "Blog deleted successfully" });
});
