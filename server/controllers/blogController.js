const Blog = require("../models/Blog");
const asyncHandler = require("../middleware/asyncHandler");
const mongoose = require("mongoose");

// @desc    Get published blogs (public)
// @route   GET /api/blogs
// @access  Public
exports.getPublishedBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({ status: "published" }).sort({ publishedAt: -1, createdAt: -1 });
  res.status(200).json({ success: true, count: blogs.length, data: blogs });
});

// @desc    Get single blog by slug or ID (public)
// @route   GET /api/blogs/:slug
// @access  Public
exports.getBlogBySlug = asyncHandler(async (req, res) => {
  const param = req.params.slug;
  let blog = await Blog.findOne({ slug: param });

  if (!blog && mongoose.Types.ObjectId.isValid(param)) {
    blog = await Blog.findById(param);
  }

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
    .trim()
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
  const { title, excerpt, content, coverImage, author, tags, status } = req.body;

  const updateFields = {
    title,
    excerpt,
    content,
    coverImage,
    author,
    status,
  };

  if (tags) {
    updateFields.tags = Array.isArray(tags) ? tags : tags.split(",").map((t) => t.trim()).filter(Boolean);
  }

  const blog = await Blog.findByIdAndUpdate(req.params.id, updateFields, {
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
