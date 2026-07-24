import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { blogApi } from "../services/blogApi";
import { Calendar, User, ArrowLeft, Tag } from "lucide-react";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await blogApi.getBlogBySlug(slug);
        if (res.success) {
          setBlog(res.data);
        }
      } catch (err) {
        console.error("Error fetching blog detail:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-arenaBlack flex items-center justify-center text-neonGreen font-display text-2xl">
        Loading Article...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-arenaBlack py-20 text-center space-y-4">
        <h2 className="font-display text-3xl text-white uppercase">Article Not Found</h2>
        <Link to="/blog" className="text-neonGreen underline">Back to All Blogs</Link>
      </div>
    );
  }

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-neonGreen transition-colors"
        >
          <ArrowLeft size={16} /> Back to Blog List
        </Link>

        {/* Article Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 font-mono">
            <span className="flex items-center gap-1">
              <User size={14} className="text-neonGreen" /> {blog.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} className="text-neonGreen" />
              {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-white leading-tight">
            {blog.title}
          </h1>

          {blog.tags && blog.tags.length > 0 && (
            <div className="flex items-center gap-2 pt-2">
              <Tag size={14} className="text-neonGreen" />
              {blog.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full bg-arenaDarkGrey border border-neonGreen/40 text-neonGreen text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Cover Image */}
        {blog.coverImage && (
          <div className="rounded-2xl overflow-hidden border border-arenaMediumGrey">
            <img src={blog.coverImage} alt={blog.title} className="w-full max-h-[450px] object-cover" />
          </div>
        )}

        {/* Content */}
        <div className="bg-arenaDarkGrey p-8 rounded-2xl border border-arenaMediumGrey text-gray-200 text-base leading-relaxed space-y-6">
          <p className="text-lg font-semibold text-white border-l-4 border-neonGreen pl-4 py-1 italic">
            "{blog.excerpt}"
          </p>
          <div className="whitespace-pre-line">{blog.content}</div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
