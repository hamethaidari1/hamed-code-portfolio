import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { useInView } from "react-intersection-observer";

const CTA = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section 
      ref={ref}
      className="w-full py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(79,70,229,0.1) 100%)',
        borderTop: '1px solid rgba(124,58,237,0.3)'
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-6xl mb-6 inline-block animate-bounce">
            🚀
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Ready to Build Something Amazing?
          </h2>
          
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's turn your ideas into reality. <br className="hidden md:block" />
            Available for freelance & full-time opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all group"
            >
              Start a Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-transparent border-2 border-[#7C3AED]/50 text-white font-bold text-lg hover:bg-[#7C3AED]/10 transition-all flex items-center justify-center"
            >
              Schedule a Call
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-[#7C3AED]/20 hover:scale-110 transition-all">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-[#7C3AED]/20 hover:scale-110 transition-all">
              <Linkedin size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-[#7C3AED]/20 hover:scale-110 transition-all">
              <Twitter size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;