import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Send, Mail, MapPin, Terminal } from "lucide-react";
import { useState, FormEvent } from "react";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0f1e]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Ready to secure your project or start a new build? Let's discuss your requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
                <h3 className="text-2xl font-bold">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Email</p>
                      <p className="text-white font-medium">hello@yourportfolio.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Location</p>
                      <p className="text-white font-medium">Remote / Global</p>
                    </div>
                  </div>
                </div>
            </div>

            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20 relative overflow-hidden">
                <div className="flex items-center gap-3 mb-4">
                    <Terminal className="text-primary" />
                    <h4 className="font-bold">Security Notice</h4>
                </div>
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                    All communications are encrypted and handled with strict confidentiality. 
                    I recommend using PGP for sensitive project discussions.
                </p>
                <div className="flex gap-4">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-white/60 hover:text-primary hover:border-primary/40 transition-all"
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="p-8 md:p-10 glass-card border border-white/10 space-y-6 relative"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Project Category</label>
              <select className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white/50 focus:outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer">
                  <option>Web Development</option>
                  <option>Security Audit</option>
                  <option>Mobile App</option>
                  <option>Other Enquiry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/50 px-1">Your Message</label>
              <textarea
                required
                rows={4}
                className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-all resize-none"
                placeholder="Tell me about your project or security needs..."
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className="w-full py-5 rounded-xl bg-primary text-black font-bold flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitted ? "Transmission Successful" : "Send Mission Brief"}
              <Send size={18} className={submitted ? "hidden" : "block"} />
            </button>
            
            {submitted && (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-16 left-0 right-0 text-center text-primary font-bold text-sm"
                >
                    Message received. Acknowledging...
                </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
