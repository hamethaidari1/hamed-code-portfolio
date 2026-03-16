import { motion } from "framer-motion";
import { ExternalLink, Github, Shield, Smartphone, Globe, Loader2, Download, ShoppingCart, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { projectsAPI } from "../services/api";

const categories = ["All", "Web", "Security", "Mobile", "iOS"];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      console.log('=== Fetching public projects ===');
      try {
        setLoading(true);
        // Fetch projects from the real backend
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/projects?featured=true`);
        const data = await response.json();
        console.log('Public projects fetched:', data.projects?.length || 0);
        setProjects(data.projects || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  const handleBuyClick = (project: any) => {
    if (project.sale_type === 'contact') {
      // Handle contact scroll or modal
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (project.sale_type === 'paid') {
      navigate(`/projects/${project.id}/purchase`, { state: { project } });
    } else {
      // Free download logic
      window.open(project.github_url || project.live_url, '_blank');
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#0a0f1e]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            A selection of my technical builds across full-stack development and security engineering.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${
                  filter === cat 
                    ? "bg-primary text-black border-primary" 
                    : "bg-white/5 text-white/60 border-white/10 hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-white/40 font-mono text-sm tracking-widest uppercase">Initializing_Secure_Fetch...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
            <p className="text-white/40">No featured projects found in this category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, i) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="group glass-card overflow-hidden border border-white/5 hover:border-primary/20"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img 
                    src={(project.image_url || project.images?.[0])?.startsWith('http') ? (project.image_url || project.images?.[0]) : `${import.meta.env.VITE_API_URL}${project.image_url || project.images?.[0]}`} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {project.category.toLowerCase() === "security" && <Shield size={12} />}
                      {project.category.toLowerCase() === "web" && <Globe size={12} />}
                      {project.category.toLowerCase() === "mobile" && <Smartphone size={12} />}
                      {project.category.toLowerCase() === "ios" && <Smartphone size={12} />}
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm mb-6 leading-relaxed line-clamp-2">
                    {project.short_description || project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech_stack.map((tag: string) => (
                      <span key={tag} className="px-2.5 py-1 text-[11px] font-mono rounded bg-white/5 text-white/40 border border-white/10">
                        #{tag.toLowerCase()}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-6">
                      {project.github_url && (
                        <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-white/80 hover:text-primary transition-colors">
                          <Github size={18} />
                          Source
                        </a>
                      )}
                      {project.live_url && (
                        <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-white/80 hover:text-primary transition-colors">
                          <ExternalLink size={18} />
                          Live Preview
                        </a>
                      )}
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                      {project.sale_type === 'paid' ? (
                        <span className="px-3 py-1 rounded bg-purple-500/15 text-purple-400 border border-purple-500/30 font-bold text-lg">
                          ${project.price} USD
                        </span>
                      ) : project.sale_type === 'contact' ? (
                        <span className="px-3 py-1 rounded bg-slate-500/15 text-slate-400 border border-slate-500/30 text-sm font-medium">
                          Custom
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded bg-green-500/15 text-green-500 border border-green-500/30 text-sm font-medium">
                          FREE
                        </span>
                      )}

                      <button
                        onClick={() => handleBuyClick(project)}
                        className={`
                          flex items-center gap-2 px-5 py-2 rounded-lg font-semibold text-sm transition-all
                          ${project.sale_type === 'paid' 
                            ? 'bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-purple-500/20'
                            : project.sale_type === 'contact'
                            ? 'bg-transparent border border-slate-500/40 text-slate-400 hover:border-[#8B5CF6] hover:text-[#8B5CF6]'
                            : 'bg-green-500/15 text-green-500 border border-green-500/30 hover:bg-green-500/25'}
                        `}
                      >
                        {project.sale_type === 'paid' && (
                          <>Buy Now <ShoppingCart size={16} /></>
                        )}
                        {project.sale_type === 'contact' && (
                          <>Contact Me <MessageCircle size={16} /></>
                        )}
                        {(project.sale_type === 'free' || !project.sale_type) && (
                          <>Download <Download size={16} /></>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
