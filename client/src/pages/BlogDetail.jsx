import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { blogApi } from "../services/blogApi";
import { Calendar, User, ArrowLeft, Tag, Clock, Share2, ArrowRight, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";

const defaultArticles = [
  {
    _id: "default-1",
    title: "Mastering the Tape-Ball Bounce in Indoor Nets",
    slug: "mastering-tape-ball-bounce",
    excerpt: "Essential seam control and pitch adjustment techniques for maximum performance inside synthetic indoor lanes.",
    content: `Indoor cricket turf offers a unique playing surface that demands specialized bowling and batting techniques compared to open grass fields.

### 1. Seam Control & Pitch Surface Analysis
When bowling with a tape-ball or leather ball on high-density synthetic turf, the surface friction differs significantly from natural clay pitches. Spin bowlers gain sharper grip, while fast bowlers can utilize seam alignment to generate deceptive extra bounce.

### 2. High-Speed Bowling Machine Drills
Utilizing our automated bowling machines at 120km/h+ allows batsmen to fine-tune their footwork and bat swing speed. Consistent repetition in 60-minute floodlit sessions builds muscle memory for match days.

### 3. Footwear and Grip Traction
Non-marking rubberized court shoes are recommended for indoor turf to maintain firm lateral grip during quick direction changes. Proper footwear prevents slip injuries and maximizes stride momentum.`,
    coverImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop",
    author: "The Crease Team",
    tags: ["Cricket", "Training", "Technique"],
    createdAt: new Date().toISOString(),
  },
  {
    _id: "default-2",
    title: "Pro Rubberized Badminton Mat Technology",
    slug: "badminton-mat-technology",
    excerpt: "Why BWF-certified multi-layer synthetic court mats enhance player shock absorption and agility.",
    content: `Badminton is a high-intensity sport requiring rapid lateral lunges and high vertical jumps. Standard hard concrete floors cause severe long-term knee and ankle strain.

### Multi-Layer Cushioning
Our arena features BWF-approved synthetic rubberized mats with 4.5mm shock-absorbing underlayment. This minimizes impact pressure on joints while delivering 100% grip traction for sharp court recovery.

### Zero-Glare Stadium Lighting
Overhead LED floodlights are positioned outside the overhead drop angle, eliminating eye glare during overhead smashes and net clears.`,
    coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1200&auto=format&fit=crop",
    author: "Arena Sports Specialist",
    tags: ["Badminton", "Facility", "Safety"],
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

const BlogDetail = () => {
  const { id, slug } = useParams();
  const articleKey = id || slug;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      try {
        if (articleKey) {
          const res = await blogApi.getBlogBySlug(articleKey);
          if (res.success && res.data) {
            setBlog(res.data);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.error("Error fetching blog detail:", err);
      }

      // Fallback lookup
      const matched = defaultArticles.find((a) => a._id === articleKey || a.slug === articleKey) || defaultArticles[0];
      setBlog(matched);
      setLoading(false);
    };

    fetchBlog();
  }, [articleKey]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Article URL copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-arenaBlack flex items-center justify-center text-neonGreen font-display text-2xl animate-pulse">
        Loading Article...
      </div>
    );
  }

  const coverImg = formatImageUrl(blog?.coverImage, defaultArticles[0].coverImage);

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12 font-body">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Navigation Top Bar */}
        <div className="flex justify-between items-center border-b border-arenaMediumGrey/60 pb-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-gray-400 hover:text-neonGreen transition-colors uppercase tracking-wider"
          >
            <ArrowLeft size={16} /> Back to All Articles
          </Link>

          <button
            onClick={handleShare}
            className="px-3.5 py-1.5 rounded-full bg-arenaDarkGrey border border-arenaMediumGrey hover:border-neonGreen text-xs text-gray-300 hover:text-neonGreen transition-all flex items-center gap-1.5"
          >
            <Share2 size={14} /> Share Article
          </button>
        </div>

        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 font-mono">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-arenaDarkGrey rounded-full border border-arenaMediumGrey text-white">
              <User size={13} className="text-neonGreen" /> {blog.author || "The Crease Team"}
            </span>

            <span className="flex items-center gap-1.5 px-3 py-1 bg-arenaDarkGrey rounded-full border border-arenaMediumGrey">
              <Calendar size={13} className="text-neonGreen" />
              {new Date(blog.createdAt || blog.publishedAt || Date.now()).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>

            <span className="flex items-center gap-1.5 px-3 py-1 bg-arenaDarkGrey rounded-full border border-arenaMediumGrey">
              <Clock size={13} className="text-neonGreen" /> 4 Min Read
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white font-black leading-tight">
            {blog.title}
          </h1>

          {blog.tags && blog.tags.length > 0 && (
            <div className="flex items-center gap-2 pt-2">
              <Tag size={14} className="text-neonGreen" />
              {blog.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-0.5 rounded-full bg-arenaDarkGrey border border-neonGreen/40 text-neonGreen font-mono text-[11px] uppercase font-bold"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Cover Banner Image */}
        <div className="rounded-2xl overflow-hidden border border-arenaMediumGrey bg-arenaDarkGrey relative shadow-2xl h-80 sm:h-96">
          <img
            src={coverImg}
            alt={blog.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultArticles[0].coverImage;
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-arenaBlack via-transparent to-transparent opacity-80" />
        </div>

        {/* Excerpt Box */}
        {blog.excerpt && (
          <div className="bg-arenaDarkGrey p-6 rounded-2xl border-l-4 border-neonGreen border-y border-r border-arenaMediumGrey space-y-2">
            <span className="text-[10px] font-mono text-neonGreen font-bold uppercase tracking-widest block">
              [ ARTICLE SUMMARY ]
            </span>
            <p className="text-lg font-semibold text-white italic leading-relaxed">
              "{blog.excerpt}"
            </p>
          </div>
        )}

        {/* Main Body Content */}
        <div className="bg-arenaDarkGrey/80 p-6 sm:p-10 rounded-2xl border border-arenaMediumGrey text-gray-200 text-base leading-relaxed space-y-6 shadow-xl">
          <div className="whitespace-pre-line text-sm sm:text-base leading-loose font-body space-y-4">
            {blog.content}
          </div>
        </div>

        {/* Book Turf Session CTA Banner */}
        <div className="bg-gradient-to-r from-arenaDarkGrey via-arenaBlack to-arenaDarkGrey border-2 border-neonGreen rounded-2xl p-8 space-y-4 text-center relative overflow-hidden shadow-glow-lg">
          <span className="text-xs font-mono text-neonGreen uppercase tracking-widest font-bold block">
            READY TO TRAIN LIKE A PRO?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl uppercase font-black text-white">
            BOOK YOUR <span className="text-neonGreen drop-shadow-glow">ARENA SLOT NOW</span>
          </h2>
          <p className="text-xs text-gray-400 max-w-lg mx-auto">
            Reserve floodlit lanes for Cricket Nets, Badminton Courts, Bowling Pitch, or Practice Matches with zero upfront booking fees.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/booking"
              className="px-8 py-3.5 bg-neonGreen text-arenaBlack font-display font-extrabold text-sm uppercase tracking-wider rounded-full hover:shadow-glow hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>Explore Available Slots</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
