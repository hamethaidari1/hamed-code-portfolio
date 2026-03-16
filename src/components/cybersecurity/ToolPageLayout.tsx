import { motion } from "framer-motion";
import { ChevronLeft, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";


interface ToolPageLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  icon: React.ReactNode;
  breadcrumb: string;
  howItWorks: string[];
  useCases: string[];
}

const ToolPageLayout = ({
  children,
  title,
  description,
  icon,
  breadcrumb,
  howItWorks,
  useCases,
}: ToolPageLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white relative overflow-hidden flex flex-col pt-20">
      <Navbar />
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="section-container relative z-10 flex-1 flex flex-col !pt-0">
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between pt-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-mono text-white/40">
            <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home size={12} />
              Home
            </Link>
            <span>/</span>
            <Link to="/cybersecurity" className="hover:text-primary transition-colors">
              Cybersecurity
            </Link>
            <span>/</span>
            <span className="text-primary">{breadcrumb}</span>
          </div>
          
          <button 
            onClick={() => navigate("/cybersecurity")}
            style={{ 
              color: '#00f5ff',
              background: 'transparent',
              border: '1px solid rgba(0, 245, 255, 0.3)',
              transition: 'all 0.3s ease'
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#00f5ff1a] hover:border-[#00f5ff] hover:shadow-[0_0_10px_rgba(0,245,255,0.2)] group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
        </div>

        {/* Page Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex p-6 rounded-3xl bg-primary/5 border border-primary/20 text-primary mb-6 shadow-[0_0_50px_rgba(0,245,255,0.15)]"
          >
            <div className="w-16 h-16 flex items-center justify-center">
              {icon}
            </div>
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            {title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 max-w-2xl mx-auto font-mono text-sm uppercase tracking-widest"
          >
            {description}
          </motion.p>
        </div>

        {/* Tool Interaction Area */}
        <div className="flex justify-center mb-24">
          <div className="w-full max-w-[700px]">
            {children}
          </div>
        </div>

        {/* Info Sections */}
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 border border-white/10"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-primary rounded-full" />
              How It Works
            </h3>
            <div className="space-y-4">
              {howItWorks.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                    0{i + 1}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 border border-white/10"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-primary rounded-full" />
              Primary Use Cases
            </h3>
            <ul className="space-y-4">
              {useCases.map((useCase, i) => (
                <li key={i} className="flex items-center gap-3 text-white/60 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {useCase}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="text-center pb-20 border-t border-white/5 pt-12">
            <p className="text-white/20 text-xs font-mono uppercase tracking-[0.2em]">
                {">"} EDUCATIONAL DISCLOSURE: THIS TOOL IS FOR ETHICAL USE AND EDUCATIONAL PURPOSES ONLY.
            </p>
        </div>
      </div>
    </div>
  );
};

export default ToolPageLayout;
