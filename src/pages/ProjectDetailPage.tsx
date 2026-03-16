import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, Github, ExternalLink, Calendar, 
  Tag, Shield, DollarSign, Lock 
} from "lucide-react";
import { projectsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PayPalButton from "../components/PayPalButton";
import { toast } from "sonner";

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await projectsAPI.getById(id!);
        setProject(response.project);
      } catch (error) {
        toast.error("Failed to load project details");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  const handlePurchaseSuccess = (details: any) => {
    toast.success("Purchase successful! You can now download the project.");
    // Ideally refresh project data or unlock download
    // For now, redirect to success page
    navigate("/payment/success", { state: { order: details, project } });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!project) return null;

  const images = project.images && project.images.length > 0 
    ? project.images 
    : [project.image_url];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <Navbar />
      
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Link 
          to="/#projects" 
          className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black/40"
            >
              <img 
                src={images[activeImage]?.startsWith('http') ? images[activeImage] : `${import.meta.env.VITE_API_URL}${images[activeImage]}`}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-24 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src={img.startsWith('http') ? img : `${import.meta.env.VITE_API_URL}${img}`}
                      alt="Thumbnail" 
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  project.category === 'security' 
                    ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                    : 'bg-primary/10 text-primary border border-primary/20'
                }`}>
                  {project.category}
                </span>
                {project.featured && (
                  <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <DollarSign size={12} /> Featured
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
              <p className="text-xl text-white/60 leading-relaxed">{project.short_description}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-white/60 font-mono text-sm uppercase tracking-widest">Price</span>
                <span className="text-3xl font-bold text-white">
                  {Number(project.price) > 0 ? `$${project.price}` : "Free"}
                </span>
              </div>

              {Number(project.price) > 0 ? (
                user ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-yellow-400 bg-yellow-400/10 p-3 rounded-lg border border-yellow-400/20">
                      <Lock size={16} />
                      Secure payment via PayPal
                    </div>
                    <PayPalButton 
                      amount={Number(project.price)} 
                      projectId={project.id} 
                      onSuccess={handlePurchaseSuccess}
                    />
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    className="block w-full py-4 rounded-xl bg-white/10 text-white text-center font-bold hover:bg-white/20 transition-all border border-white/5"
                  >
                    Login to Purchase
                  </Link>
                )
              ) : (
                <a 
                  href={project.github_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full py-4 rounded-xl bg-green-500/20 text-green-400 border border-green-500/20 text-center font-bold hover:bg-green-500/30 transition-all"
                >
                  Download Free
                </a>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Tag size={18} className="text-primary" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack?.map((tech: string) => (
                  <span key={tech} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white/70">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold">Description</h3>
              <div className="prose prose-invert max-w-none">
                <p className="text-white/70 leading-relaxed whitespace-pre-wrap">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-6 border-t border-white/10">
              {project.github_url && (
                <a 
                  href={project.github_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                >
                  <Github size={20} />
                  <span>View Source</span>
                </a>
              )}
              {project.live_url && (
                <a 
                  href={project.live_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                >
                  <ExternalLink size={20} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetailPage;