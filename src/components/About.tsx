import { motion } from "framer-motion";
import { User, Rocket, Code, Download } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="relative bg-[#0a0f1e] overflow-visible">
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass-card border border-white/10 p-2">
              <img 
                src="/mepic.jpg" 
                alt="Hamed" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 p-6 glass-card border border-primary/40 bg-primary/10 backdrop-blur-xl rounded-2xl shadow-2xl">
              <p className="text-4xl font-bold font-heading text-primary">5+</p>
              <p className="text-xs font-bold uppercase tracking-wider text-white/60">Years of Experience</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              <User size={14} />
              About Me
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Designing the Future with <br />
              <span className="text-primary italic">Security & Precision.</span>
            </h2>
            
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                I am a solution-oriented Full-Stack Developer and Cybersecurity Specialist based in London. 
                With a deep focus on building scalable systems, I bridge the gap between complex backend 
                architectures and intuitive user experiences.
              </p>
              <p>
                My journey in tech began with a curiosity for how things break, which naturally led me 
                into the world of cybersecurity. Today, I use that "hacker mindset" to build more 
                resilient applications from the ground up.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <Rocket className="text-primary mb-3" />
                <h4 className="font-bold text-white mb-1">Fast Performance</h4>
                <p className="text-xs text-white/40">Optimized for speed and efficiency.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <Code className="text-primary mb-3" />
                <h4 className="font-bold text-white mb-1">Clean Architect</h4>
                <p className="text-xs text-white/40">Scalable and maintainable codebases.</p>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
                <button className="px-8 py-4 rounded-xl bg-primary text-black font-bold flex items-center gap-3 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-all">
                    <Download size={18} />
                    Download CV
                </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
