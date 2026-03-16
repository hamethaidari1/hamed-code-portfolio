import { motion } from "framer-motion";
import { Code2, Server, Layout, ShieldCheck, Database, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Layout,
    skills: ["React", "Vue", "TypeScript", "TailwindCSS"],
    color: "group-hover:text-blue-400"
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "PostgreSQL", "REST API"],
    color: "group-hover:text-purple-400"
  },
  {
    title: "Mobile/iOS",
    icon: Cpu,
    skills: ["Swift", "SwiftUI", "Xcode", "React Native", "Expo"],
    color: "group-hover:text-emerald-400"
  },
  {
    title: "Security",
    icon: ShieldCheck,
    skills: ["Kali Linux", "Burp Suite", "Nmap", "Wireshark"],
    color: "group-hover:text-primary"
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-[#0a0f1e]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            <Cpu size={14} />
            Tech Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Evolution of <span className="text-primary italic">Excellence.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Continuously refining my toolkit with the latest industry-standard technologies 
            to deliver cutting-edge results.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 glass-card border border-white/5 hover:border-primary/20 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-colors">
                <cat.icon className={`w-7 h-7 text-white/60 transition-colors ${cat.color}`} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-6 underline decoration-primary/20 underline-offset-8">
                {cat.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs font-bold text-white/50 hover:text-primary hover:border-primary/30 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
