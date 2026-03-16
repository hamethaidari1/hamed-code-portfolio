import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Image as ImageIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  source: { name: string };
}

const Blog = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchLatestNews = async () => {
    try {
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=3&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
      );
      const data = await response.json();
      
      if (data.articles) {
        setArticles(data.articles);
      }
    } catch (error) {
      console.error("Failed to fetch news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLatestNews();
    
    // Auto refresh every 30 minutes (1800000 ms)
    const interval = setInterval(fetchLatestNews, 1800000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  const getReadTime = (description: string | null) => {
    if (!description) return "2 min";
    return Math.ceil(description.length / 500) + " min";
  };

  return (
    <section id="blog" className="py-24 bg-[#0a0f1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Latest <span className="text-[#7C3AED]">Articles</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Sharing real-time insights on technology and the future of development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {loading ? (
            // Skeleton Loading State
            [...Array(3)].map((_, i) => (
              <div key={i} className="glass-card border border-white/5 overflow-hidden animate-pulse rounded-2xl">
                <div className="aspect-video bg-white/5" />
                <div className="p-6">
                  <div className="flex gap-3 mb-4">
                    <div className="h-3 bg-white/5 rounded w-20" />
                    <div className="h-3 bg-white/5 rounded w-16" />
                  </div>
                  <div className="h-6 bg-white/5 rounded w-full mb-2" />
                  <div className="h-6 bg-white/5 rounded w-3/4 mb-6" />
                  <div className="flex gap-2 mb-6">
                    <div className="h-5 bg-white/5 rounded w-16" />
                  </div>
                  <div className="h-4 bg-white/5 rounded w-24" />
                </div>
              </div>
            ))
          ) : (
            // Real Articles
            articles.map((article, i) => (
              <motion.article
                key={article.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group glass-card border border-white/5 hover:border-[#7C3AED]/30 overflow-hidden rounded-2xl flex flex-col cursor-pointer"
                onClick={() => window.open(article.url, '_blank')}
              >
                <div className="aspect-video overflow-hidden relative bg-[#0a0f1e]">
                  {article.urlToImage ? (
                    <img 
                      src={article.urlToImage} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).parentElement?.classList.add('fallback-bg');
                      }}
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}
                    >
                      <ImageIcon className="w-12 h-12 text-white/20" />
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-white/40 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(article.publishedAt)}
                    </div>
                    <div className="w-1 h-1 rounded-full bg-white/10" />
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      {getReadTime(article.description)}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#7C3AED] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#7C3AED]/10 text-[#A78BFA]">
                      {article.source.name}
                    </span>
                  </div>
                  
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#7C3AED] group-hover:gap-3 transition-all">
                    Read Article
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>
        
        <div className="mt-16 text-center">
            <button 
              onClick={() => navigate('/blog')}
              className="inline-block px-10 py-4 rounded-xl border-2 border-[#7C3AED]/50 text-white font-bold hover:bg-[#7C3AED]/10 transition-all"
            >
                View All Articles →
            </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
