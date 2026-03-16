import { motion } from "framer-motion";
import { ArrowRight, Shield, ChevronDown, Download, Star, Smartphone, Lock } from "lucide-react";
import { useState, useEffect } from "react";

const jobTitles = [
  "Full-Stack Developer",
  "iOS Engineer",
  "Cybersecurity Specialist"
];

const Hero = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % jobTitles.length;
      const fullText = jobTitles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-visible bg-[#0a0f1e] pt-[80px]">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#7C3AED]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#4F46E5]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Column (55%) */}
        <div className="lg:col-span-7 text-left flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] mb-4 w-fit"
          >
            <span className="text-sm font-bold tracking-wide">🚀 Available for Hire</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-[60px] font-bold tracking-tight mb-2 leading-[1.1] text-white"
          >
            Building Secure
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-[60px] font-bold tracking-tight mb-3 leading-[1.1] bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] to-[#4F46E5]"
          >
            Digital Futures.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl font-medium text-white/80 h-8 mb-3 font-heading flex items-center"
          >
            <span className="text-white">{text}</span>
            <span className="animate-pulse bg-[#7C3AED] ml-1 w-1 px-0.5 inline-block h-6 align-middle" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg text-white/60 max-w-xl mb-6 leading-relaxed"
          >
            I specialize in building secure web applications and native iOS experiences with a focus on architectural integrity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-6"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white font-bold flex items-center gap-2 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all group"
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-transparent border-2 border-[#7C3AED]/50 text-white font-bold hover:bg-[#7C3AED]/10 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 text-sm font-medium text-white/70"
          >
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#A78BFA] fill-[#A78BFA]" />
              <span>5+ Years Exp</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#A78BFA]" />
              <span>40+ Projects</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#A78BFA]" />
              <span>Security Expert</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column (45%) */}
        <div className="lg:col-span-5 relative hidden lg:flex justify-center items-center h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex items-center justify-center w-[420px] h-[500px]"
          >
            {/* Animated background behind photo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/30 to-[#4F46E5]/30 rounded-[30px] blur-3xl animate-[spin_10s_linear_infinite]" />
            
            {/* Animated Dashed Ring */}
            <div 
              className="absolute w-[420px] h-[500px] border border-dashed border-[#7C3AED]/30 rounded-[28px] animate-[spin_20s_linear_infinite]" 
            />

            {/* Profile Photo Container (Rounded Rectangle) */}
            <div 
              className="relative w-[380px] h-[460px] z-10 overflow-hidden group"
              style={{
                borderRadius: '24px',
                border: '2px solid rgba(124,58,237,0.6)',
                boxShadow: '0 0 30px rgba(124,58,237,0.3), 0 0 60px rgba(124,58,237,0.15), inset 0 0 30px rgba(124,58,237,0.05)'
              }}
            >
              {/* Photo */}
              <img 
                src="/mepic.jpg" 
                alt="Hamed"
                className="w-full h-full object-cover object-[center_top] transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay at bottom to hide red background */}
              <div 
                className="absolute inset-0 z-[2] pointer-events-none" 
                style={{ 
                  background: 'linear-gradient(to top, #0a0f1e 0%, rgba(10,15,30,0.6) 30%, transparent 60%)' 
                }} 
              />

              {/* Subtle scanline effect overlay */}
              <div 
                className="absolute inset-0 z-[3] pointer-events-none opacity-30" 
                style={{ 
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)' 
                }} 
              />
              
              {/* Corner Accents (Pure CSS using div borders to simulate ::before/::after) */}
              <div className="absolute top-0 left-0 w-[30px] h-[30px] border-t-2 border-l-2 border-[#7C3AED] shadow-[0_0_8px_#7C3AED] z-[4]" style={{ borderTopLeftRadius: '22px' }} />
              <div className="absolute top-0 right-0 w-[30px] h-[30px] border-t-2 border-r-2 border-[#7C3AED] shadow-[0_0_8px_#7C3AED] z-[4]" style={{ borderTopRightRadius: '22px' }} />
              <div className="absolute bottom-0 left-0 w-[30px] h-[30px] border-b-2 border-l-2 border-[#7C3AED] shadow-[0_0_8px_#7C3AED] z-[4]" style={{ borderBottomLeftRadius: '22px' }} />
              <div className="absolute bottom-0 right-0 w-[30px] h-[30px] border-b-2 border-r-2 border-[#7C3AED] shadow-[0_0_8px_#7C3AED] z-[4]" style={{ borderBottomRightRadius: '22px' }} />
            </div>

            {/* Floating Tech Badges */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[15%] left-[-8%] z-20 flex items-center gap-2"
              style={{
                background: 'rgba(124,58,237,0.15)',
                border: '1px solid rgba(124,58,237,0.4)',
                borderRadius: '20px',
                padding: '6px 14px',
                fontSize: '13px',
                color: 'white',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 15px rgba(124,58,237,0.2)'
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#61DAFB]" /> React
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
              className="absolute top-[25%] right-[-10%] z-20 flex items-center gap-2"
              style={{
                background: 'rgba(124,58,237,0.15)',
                border: '1px solid rgba(124,58,237,0.4)',
                borderRadius: '20px',
                padding: '6px 14px',
                fontSize: '13px',
                color: 'white',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 15px rgba(124,58,237,0.2)'
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#FA7343]" /> Swift
            </motion.div>

            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 2, ease: "easeInOut" }}
              className="absolute bottom-[25%] left-[-12%] z-20 flex items-center gap-2"
              style={{
                background: 'rgba(124,58,237,0.15)',
                border: '1px solid rgba(124,58,237,0.4)',
                borderRadius: '20px',
                padding: '6px 14px',
                fontSize: '13px',
                color: 'white',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 15px rgba(124,58,237,0.2)'
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#68A063]" /> Node.js
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
              className="absolute bottom-[15%] right-[-8%] z-20 flex items-center gap-2"
              style={{
                background: 'rgba(124,58,237,0.15)',
                border: '1px solid rgba(124,58,237,0.4)',
                borderRadius: '20px',
                padding: '6px 14px',
                fontSize: '13px',
                color: 'white',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 15px rgba(124,58,237,0.2)'
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#557C94]" /> Kali Linux
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-50 cursor-pointer"
        onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={30} className="text-[#A78BFA]" />
      </motion.div>
    </section>
  );
};

export default Hero;
