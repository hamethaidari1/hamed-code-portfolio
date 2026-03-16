import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Globe, Search, ShieldAlert, Mail, ArrowRight, ShieldCheck, Cpu, Terminal, ChevronLeft } from "lucide-react";
import Navbar from "../../components/Navbar";


const tools = [
  {
    id: "ip-lookup",
    title: "IP Lookup",
    description: "Geolocate and analyze network metadata for any IP address.",
    icon: <Globe className="text-primary" size={32} />,
    href: "/cybersecurity/ip-lookup"
  },
  {
    id: "domain-checker",
    title: "Domain Checker",
    description: "Reveal ownership, registrar, and expiration data via WHOIS.",
    icon: <Search className="text-primary" size={32} />,
    href: "/cybersecurity/domain-checker"
  },
  {
    id: "url-scanner",
    title: "URL Scanner",
    description: "Detect phishing threats and malicious redirects in URLs.",
    icon: <ShieldAlert className="text-primary" size={32} />,
    href: "/cybersecurity/url-scanner"
  },
  {
    id: "email-checker",
    title: "Email Checker",
    description: "Verify mail integrity and detect disposable providers.",
    icon: <Mail className="text-primary" size={32} />,
    href: "/cybersecurity/email-checker"
  }
];

const CybersecurityPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white pt-20 pb-20 overflow-visible relative">
      <Navbar />
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(var(--primary) 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }} />
      
      <div className="section-container relative z-10 !pt-0">
        {/* Back to Home Button */}
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="pt-4 mb-4"
        >
            <button 
                onClick={() => navigate("/")}
                style={{ 
                    color: '#00f5ff',
                    background: 'transparent',
                    border: '1px solid rgba(0, 245, 255, 0.3)',
                    transition: 'all 0.3s ease'
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#00f5ff1a] hover:border-[#00f5ff] hover:shadow-[0_0_10px_rgba(0,245,255,0.2)] group"
            >
                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
            </button>
        </motion.div>

        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <ShieldCheck size={14} />
            Security Intelligence Hub
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Interactive Security <span className="text-primary">Toolbox</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg md:text-xl font-mono"
          >
            {">"} Deploying heuristic analysis probes. Select a module to begin scan.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={tool.href} className="flex flex-col h-full glass-card p-8 border border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Terminal size={120} />
                </div>
                
                <div className="mb-6 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  {tool.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{tool.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-8 flex-1">
                  {tool.description}
                </p>
                
                <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest group">
                  LAUNCH_MODULE 
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info Grid */}
        <div className="mt-32 grid md:grid-cols-3 gap-12 border-t border-white/5 pt-20">
            <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Cpu className="text-primary" size={20} />
                </div>
                <h4 className="text-lg font-bold">Real-time Analysis</h4>
                <p className="text-white/40 text-sm leading-relaxed">
                    Tools rely on global security signatures and real-time enrichment APIs for high-fidelity scanning.
                </p>
            </div>
            <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="text-primary" size={20} />
                </div>
                <h4 className="text-lg font-bold">Heuristic Detection</h4>
                <p className="text-white/40 text-sm leading-relaxed">
                    Utilizing predictive scoring to identify phishing and anomalous network behavior before they manifest.
                </p>
            </div>
            <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Terminal className="text-primary" size={20} />
                </div>
                <h4 className="text-lg font-bold">Ethical Framework</h4>
                <p className="text-white/40 text-sm leading-relaxed">
                    Built for security researchers and developers to vet online assets responsibly and professionally.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CybersecurityPage;
