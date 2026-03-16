import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Calendar, 
  User as UserIcon, 
  ArrowRight, 
  ExternalLink, 
  RefreshCw, 
  X, 
  Clock,
  Newspaper
} from "lucide-react";
import Navbar from "../components/Navbar";

interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: { name: string };
  author: string;
  content: string;
}

const categories = [
  { id: "all", label: "All", query: "technology" },
  { id: "cyber", label: "Cybersecurity", query: "cybersecurity" },
  { id: "ai", label: "AI", query: "artificial intelligence" },
  { id: "mobile", label: "Mobile", query: "iOS apple android" },
  { id: "web", label: "Web Dev", query: "web development javascript react" },
];

const BlogPage = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const fetchNews = useCallback(async (catId: string) => {
    setLoading(true);
    setError(null);
    try {
      const category = categories.find(c => c.id === catId);
      const query = category?.query || "technology";
      
      // Use backend proxy to avoid CORS
      const proxyUrl = `http://localhost:5000/api/news?${catId === "all" ? "category=technology" : `q=${encodeURIComponent(query)}`}`;
      
      const response = await fetch(proxyUrl);
      const data = await response.json();

      if (data.error) {
        throw new Error(data.details || data.error);
      }

      // Filter articles that have images and titles
      const validArticles = (data.articles || []).filter((a: Article) => a.title && a.urlToImage);
      setArticles(validArticles);
    } catch (err: any) {
      setError(err.message || "Unable to load news. Please check your API key.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews(activeCategory);
  }, [activeCategory, fetchNews]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white overflow-visible">
      <Navbar />
      
      <main className="relative z-[1] pt-32 pb-20 px-4">
        <div className="section-container">
          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
            >
              <Newspaper size={14} />
              Insights & Updates
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Tech News <span className="text-primary italic">& Insights</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 text-lg md:text-xl font-mono mb-12"
            >
              {">"} Decoding the landscape of Technology & Cybersecurity.
            </motion.p>

            {/* Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-xl mx-auto"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-primary/50 transition-all font-mono"
              />
            </motion.div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary text-black border-primary shadow-[0_0_20px_rgba(0,245,255,0.3)]"
                    : "bg-white/5 border-white/10 text-white/60 hover:border-white/20 hover:bg-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* News Grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="glass-card border border-white/5 rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-white/5" />
                  <div className="p-6 space-y-4">
                    <div className="h-4 bg-white/5 rounded-full w-24" />
                    <div className="h-6 bg-white/5 rounded-full w-full" />
                    <div className="h-4 bg-white/5 rounded-full w-full" />
                    <div className="h-4 bg-white/5 rounded-full w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20 glass-card border border-red-500/10 max-w-2xl mx-auto rounded-3xl">
              <div className="w-16 h-16 bg-red-500/10 text-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <X size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Unable to load news</h3>
              <p className="text-white/40 mb-8 max-w-md mx-auto">{error}</p>
              <button
                onClick={() => fetchNews(activeCategory)}
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-black font-bold rounded-xl hover:bg-[#00d5df] transition-all"
              >
                <RefreshCw size={18} />
                Retry
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, i) => (
                <motion.article
                  key={article.url + i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex flex-col glass-card border border-white/5 hover:border-primary/30 transition-all rounded-2xl overflow-hidden cursor-pointer"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="h-52 overflow-hidden relative">
                    <img 
                      src={article.urlToImage} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-primary text-black text-[10px] font-black uppercase tracking-widest shadow-lg">
                        {categories.find(c => c.id === activeCategory)?.label || "Tech"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-[11px] text-white/30 font-bold uppercase tracking-tighter mb-4">
                      <span>{article.source.name}</span>
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-white/40 text-sm leading-relaxed mb-6 line-clamp-3">
                      {article.description}
                    </p>
                    
                    <div className="mt-auto flex items-center gap-2 text-primary text-xs font-bold tracking-widest uppercase group-hover:gap-4 transition-all">
                      Read More <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/40 font-mono italic">No articles found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </main>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100000]"
              onClick={() => setSelectedArticle(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed left-1/2 top-1/2 w-[90vw] max-w-[800px] max-h-[85vh] overflow-y-auto bg-[#0d1424] border border-[#00f5ff]/15 rounded-2xl z-[100001] shadow-2xl custom-scrollbar"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(0, 245, 255, 0.3) transparent'
              }}
            >
              {/* Custom Scrollbar Styling (Internal) */}
              <style dangerouslySetInnerHTML={{ __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { 
                  background: rgba(0, 245, 255, 0.3);
                  border-radius: 2px;
                }
              `}} />

              {/* Hero Image Section */}
              <div className="relative h-[300px] w-full">
                <img 
                  src={selectedArticle.urlToImage} 
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover rounded-t-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1424] to-transparent" />
                
                {/* Close Button X */}
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-20"
                >
                  <X size={20} />
                </button>
              </div>
              
              {/* Content Area */}
              <div className="p-8 md:p-10">
                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded bg-[#00f5ff]/20 text-[#00f5ff] text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                    {selectedArticle.source.name}
                  </span>
                  <span className="px-3 py-1 rounded bg-white/5 text-white/60 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                    {categories.find(c => c.id === activeCategory)?.label || "TECHNOLOGY"}
                  </span>
                  <div className="ml-auto flex items-center gap-4 text-xs text-white/40 font-mono">
                    {selectedArticle.author && (
                      <span className="hidden sm:flex items-center gap-1.5">
                        <UserIcon size={14} className="text-[#00f5ff]/50" />
                        {selectedArticle.author}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-[#00f5ff]/50" />
                      {formatDate(selectedArticle.publishedAt)}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl md:text-[26px] font-bold text-white mb-4 leading-[1.4]">
                  {selectedArticle.title}
                </h2>

                <p className="text-[15px] text-white/75 leading-[1.8] mb-8">
                  {selectedArticle.content || selectedArticle.description}
                </p>

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
                  <a 
                    href={selectedArticle.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#00f5ff] text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-[#00d5df] hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                  >
                    Read Full Article <ArrowRight size={16} />
                  </a>
                  <button 
                    onClick={() => setSelectedArticle(null)}
                    className="px-6 py-3 rounded-xl bg-white/5 border border-white/5 text-white/70 font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogPage;
