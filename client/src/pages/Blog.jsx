import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { blogApi } from "../services/blogApi";
import { Calendar, User, ArrowRight, BookOpen, Search, X } from "lucide-react";

const defaultArticles = [
  {
    _id: "default-1",
    title: "Mastering the Tape-Ball Bounce in Indoor Nets",
    slug: "mastering-tape-ball-bounce",
    excerpt: "Essential seam control and pitch adjustment techniques for maximum performance inside synthetic indoor lanes.",
    coverImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&auto=format&fit=crop",
    author: "The Crease Team",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "default-2",
    title: "Pro Rubberized Badminton Mat Technology",
    slug: "badminton-mat-technology",
    excerpt: "Why BWF-certified multi-layer synthetic court mats enhance player shock absorption and agility.",
    coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop",
    author: "Arena Sports Specialist",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "default-3",
    title: "Fast-Bowling Speed Tracking & Radar Analytics",
    slug: "fast-bowling-speed-tracking",
    excerpt: "How digital speed radar sensors inside our bowling lanes help bowlers increase pace and accuracy.",
    coverImage: "https://images.unsplash.com/photo-1512716676800-4b2a48f4bf00?q=80&w=800&auto=format&fit=crop",
    author: "Head Coach Imran",
    createdAt: new Date().toISOString(),
  },
];

const formatImageUrl = (url, fallback) => {
  if (!url) return fallback;
  if (url.startsWith("/uploads")) {
    return `http://localhost:5000${url}`;
  }
  return url;
};

const Blog = () => {
  const [blogs, setBlogs] = useState(defaultArticles);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await blogApi.getBlogs();
        const articles = res.data || res.blogs;
        if (res.success && articles && articles.length > 0) {
          setBlogs(articles);
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      (blog.title && blog.title.toLowerCase().includes(term)) ||
      (blog.excerpt && blog.excerpt.toLowerCase().includes(term)) ||
      (blog.author && blog.author.toLowerCase().includes(term)) ||
      (blog.category && blog.category.toLowerCase().includes(term))
    );
  });

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ INSIGHTS & ARTICLES ]</span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white font-black">
            ARENA BLOG & <span className="text-neonGreen drop-shadow-glow">COACHING TIPS</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Read expert technique guides, training tips, and updates from the indoor sports scene in Lahore.
          </p>

          {/* Search Input Bar */}
          <div className="max-w-md mx-auto relative pt-2">
            <Search className="absolute left-3.5 top-5 text-gray-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles by title, topic, or coach..."
              className="w-full bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl pl-10 pr-10 py-3 text-white focus:border-neonGreen focus:outline-none text-sm font-medium shadow-lg transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-5 text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length === 0 ? (
          <div className="p-12 text-center bg-arenaDarkGrey rounded-2xl border border-arenaMediumGrey text-gray-400 space-y-3">
            <p className="font-bold text-white text-lg">No matching articles found</p>
            <p className="text-sm">We couldn't find any articles matching "{searchTerm}".</p>
            <button
              onClick={() => setSearchTerm("")}
              className="px-5 py-2 bg-neonGreen text-arenaBlack font-bold rounded-xl text-xs uppercase tracking-wider hover:shadow-glow transition-all"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog, idx) => {
            const fallback = defaultArticles[idx % defaultArticles.length].coverImage;
            const cover = formatImageUrl(blog.coverImage || blog.imageUrl, fallback);
            const targetId = blog.slug || blog._id || "default-1";

            return (
              <div
                key={blog._id || idx}
                className="bg-arenaDarkGrey border border-arenaMediumGrey rounded-2xl overflow-hidden hover:border-neonGreen/80 transition-all flex flex-col justify-between group shadow-xl hover:-translate-y-1"
              >
                <div>
                  <div className="h-52 overflow-hidden relative bg-arenaBlack">
                    <img
                      src={cover}
                      alt={blog.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = fallback;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-arenaDarkGrey via-transparent to-transparent" />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
                      <span className="flex items-center gap-1">
                        <User size={12} className="text-neonGreen" /> {blog.author || "The Crease Team"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-neonGreen" />
                        {new Date(blog.createdAt || blog.publishedAt || Date.now()).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl uppercase tracking-wide text-white font-extrabold group-hover:text-neonGreen transition-colors line-clamp-2">
                      {blog.title}
                    </h2>

                    <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to={`/blog/${targetId}`}
                    className="inline-flex items-center gap-2 text-xs font-bold font-mono uppercase text-neonGreen group-hover:translate-x-1 transition-transform"
                  >
                    Read Full Article <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
);
};

export default Blog;
