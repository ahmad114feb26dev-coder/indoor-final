import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { blogApi } from "../services/blogApi";
import { Calendar, User, ArrowRight } from "lucide-react";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await blogApi.getBlogs();
        if (res.success) {
          setBlogs(res.data);
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ INSIGHTS & ARTICLES ]</span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white">
            ARENA BLOG & <span className="text-neonGreen">COACHING TIPS</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Read expert technique guides, training tips, and updates from the indoor sports scene in Lahore.
          </p>
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="p-12 text-center text-neonGreen font-display text-xl">
            Loading Blog Posts...
          </div>
        ) : blogs.length === 0 ? (
          <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
            No published blog posts available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden hover:border-neonGreen/60 transition-all flex flex-col justify-between group"
              >
                <div>
                  {blog.coverImage && (
                    <div className="h-48 overflow-hidden relative">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
                      <span className="flex items-center gap-1">
                        <User size={12} className="text-neonGreen" /> {blog.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-neonGreen" />
                        {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl uppercase tracking-wide text-white group-hover:text-neonGreen transition-colors">
                      {blog.title}
                    </h2>

                    <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-neonGreen hover:underline"
                  >
                    Read Full Article <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
