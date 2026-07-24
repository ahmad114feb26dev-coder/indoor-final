const express = require("express");
const router = express.Router();
const { getAllBlogs, createBlog, updateBlog, deleteBlog } = require("../controllers/blogController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", getAllBlogs); // Public route
router.post("/", protect, adminOnly, createBlog);
router.patch("/:id", protect, adminOnly, updateBlog);
router.delete("/:id", protect, adminOnly, deleteBlog);

module.exports = router;