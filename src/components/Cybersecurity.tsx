import { motion } from "framer-motion";
import { Terminal, ShieldCheck, Search, Activity, Cpu, Award } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const tools = [
  { name: "Kali Linux", icon: "🐧" },
  { name: "Burp Suite", icon: "🧷" },
  { name: "Nmap", icon: "🌐" },
  { name: "Metasploit", icon: "💀" },
  { name: "Wireshark", icon: "🦈" },
];

const skills = [
  { name: "Penetration Testing", level: 90 },
  { name: "Network Security", level: 85 },
];

const certs = [
  { name: "CompTIA Security+", issuer: "CompTIA", date: "2023" },
  { name: "CEH v12", issuer: "EC-Council", date: "2024" },
  { name: "OSCP (In Progress)", issuer: "OffSec", date: "Expected 2024" },
];

const Cybersecurity = () => {
  const [terminalText, setTerminalText] = useState("");
  const fullText = "system_init --scan --vulnerabilities\n> scanning networks...\n> found 0 critical threats.\n> security_status: OPTIMAL\n> guest@portfolio:~$ _";

  useEffect(() => {
    let currentText = "";
    let i = 0;
    const interval = setInterval(() => {
      currentText += fullText[i];
      setTerminalText(currentText);
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="cybersecurity" className="relative py-24 bg-[#0a0f1e] overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(var(--primary) 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-black/40 border border-primary/20 rounded-3xl overflow-hidden backdrop-blur-xl mb-20"
        >
          <div className="flex items-center gap-2 px-6 py-4 bg-white/5 border-b border-white/10">
            <Terminal className="text-primary w-5 h-5" />
            <span className="text-xs font-mono text-white/50">security_terminal_v1.0.4</span>
            <div className="ml-auto flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/20" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
              <div className="w-3 h-3 rounded-full bg-green-500/20" />
            </div>
          </div>
          <div className="p-8 font-mono text-sm md:text-base text-primary/80 leading-relaxed min-h-[200px]">
            <pre className="whitespace-pre-wrap">{terminalText}</pre>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Skills Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <ShieldCheck className="text-primary" />
                Security Skills
              </h3>
              <div className="space-y-6">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-primary font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-primary"
                        />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="tools">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Cpu className="text-primary" />
                Tools I Master
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <div key={tool.name} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 hover:bg-primary/10 hover:border-primary/40 transition-all cursor-default group">
                    <span className="group-hover:scale-125 transition-transform">{tool.icon}</span>
                    <span className="text-sm font-medium text-white/70">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications (Middle Wide) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Award className="text-primary" />
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {certs.map((cert, i) => (
                <div key={cert.name} className="p-6 glass-card border border-white/10 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Award size={80} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">{cert.name}</h4>
                  <p className="text-primary text-sm mb-4">{cert.issuer}</p>
                  <div className="flex items-center gap-2 text-xs text-white/30">
                      <span className="px-2 py-0.5 rounded bg-white/5">{cert.date}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>Verified</span>
                  </div>
                </div>
              ))}
              <div className="p-6 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center opacity-40 hover:opacity-100 transition-opacity">
                  <Activity className="w-8 h-8 mb-4 text-primary" />
                  <p className="text-sm font-medium">Pursuing new achievements...</p>
              </div>
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                <h4 className="text-xl font-bold mb-4 relative z-10">Responsible Disclosure</h4>
                <p className="text-white/60 text-sm leading-relaxed relative z-10">
                    I strictly follow ethical hacking guidelines and the ISO/IEC 29147:2018 standard 
                    for vulnerability disclosure. Security is a shared responsibility.
                </p>
                <div className="mt-6 flex gap-4 relative z-10 text-xs">
                    <div className="flex items-center gap-1 text-primary">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                        Ethical Scope
                    </div>
                </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Cyber Tools Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
            <ShieldCheck size={200} />
          </div>
          
          <div className="max-w-2xl relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Interactive Security <span className="text-primary">Toolbox</span></h3>
            <p className="text-white/60 text-lg mb-8 leading-relaxed font-mono">
              {">"} Specialized suite for IP reconnaissance, domain intelligence, and threat detection. 
              Deploy heuristic probes in a sandboxed environment.
            </p>
            <Link 
              to="/cybersecurity" 
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] transition-all group"
            >
              LAUNCH_TOOLBOX
              <Terminal size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Cybersecurity;
