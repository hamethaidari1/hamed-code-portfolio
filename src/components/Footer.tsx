import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, Mail, Shield, Check, Lock, CreditCard, ArrowRight, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#060b17] border-t border-[#7C3AED]/20">
      {/* Trust Badges Bar */}
      <div className="bg-[#7C3AED]/10 border-y border-[#7C3AED]/20 py-3">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-6 md:gap-12 text-xs md:text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED]">
              <Lock size={12} />
            </div>
            <span>SSL Secured</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED]">
              <CreditCard size={12} />
            </div>
            <span>PayPal Protected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED]">
              <Shield size={12} />
            </div>
            <span>Secure Checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED]">
              <Check size={12} />
            </div>
            <span>Money Back Guarantee</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-bold font-orbitron tracking-wider">
                <span className="text-[#7C3AED]">HAMED.</span>
                <span className="text-white">CODE</span>
              </h2>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Building secure, scalable, and high-performance digital solutions. 
              Bridging the gap between complex architectures and intuitive design.
            </p>
            
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#7C3AED]/20 hover:text-[#7C3AED] transition-all">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#7C3AED]/20 hover:text-[#7C3AED] transition-all">
                <Linkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#7C3AED]/20 hover:text-[#7C3AED] transition-all">
                <Twitter size={20} />
              </a>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium text-green-500">Available for hire</span>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#7C3AED] rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/#services' },
                { label: 'Cybersecurity Tools', path: '/cybersecurity' },
                { label: 'Developer Tools', path: '/devtools' },
                { label: 'Projects', path: '/#projects' },
                { label: 'Blog', path: '/blog' },
                { label: 'Pricing', path: '/pricing' }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-[#7C3AED] text-sm flex items-center gap-2 group transition-colors">
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Legal & Support */}
          <div>
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#7C3AED] rounded-full"></span>
              Legal & Support
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Terms of Service', path: '/terms' },
                { label: 'Refund Policy', path: '/refund' },
                { label: 'Contact Support', path: '/contact' },
                { label: 'FAQ', path: '/faq' }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-[#7C3AED] text-sm flex items-center gap-2 group transition-colors">
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail size={16} className="text-[#7C3AED]" />
                <a href="mailto:contact@hamed.code" className="hover:text-white transition-colors">contact@hamed.code</a>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <MapPin size={16} className="text-[#7C3AED]" />
                <span>Istanbul, Turkey</span>
              </div>
            </div>
          </div>

          {/* Column 4 - Payment & Security */}
          <div>
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#7C3AED] rounded-full"></span>
              Secure Payments
            </h3>
            
            <div style={{ 
              background: 'linear-gradient(135deg, #003087, #009cde)', 
              borderRadius: '10px', 
              padding: '16px 20px', 
              textAlign: 'center', 
              marginBottom: '16px', 
              border: '1px solid rgba(0,156,222,0.3)' 
            }}> 
              <p style={{ 
                color: 'white', 
                fontSize: '11px', 
                margin: '0 0 8px', 
                opacity: 0.8, 
                letterSpacing: '1px' 
              }}>PAYMENTS PROCESSED BY</p> 
              <img 
                src="/PayPal.png" 
                alt="PayPal" 
                style={{ 
                  height: '32px', 
                  width: 'auto', 
                  filter: 'brightness(0) invert(1)', 
                  objectFit: 'contain',
                  margin: '0 auto'
                }} 
              /> 
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1.5 rounded bg-white/5 border border-white/10 text-[10px] font-medium text-slate-400 flex items-center gap-1.5">
                  <Lock size={10} /> 256-bit SSL
                </span>
                <span className="px-2.5 py-1.5 rounded bg-white/5 border border-white/10 text-[10px] font-medium text-slate-400 flex items-center gap-1.5">
                  <Shield size={10} /> PCI DSS
                </span>
                <span className="px-2.5 py-1.5 rounded bg-white/5 border border-white/10 text-[10px] font-medium text-slate-400 flex items-center gap-1.5">
                  <Check size={10} /> Verified
                </span>
              </div>
              
              <p className="text-xs text-slate-500 leading-relaxed">
                All transactions are secured and encrypted. 
                Your payment data is never stored on our servers.
              </p>

              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shrink-0">
                  <Shield size={16} />
                </div>
                <div>
                  <p className="text-green-500 text-xs font-bold">Money Back Guarantee</p>
                  <p className="text-green-500/60 text-[10px]">30-day protection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/30 py-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HAMED.CODE. All rights reserved.</p>
          
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
            <Lock size={10} />
            <span>Payments secured by</span>
            <img 
              src="/PayPal.png" 
              alt="PayPal" 
              style={{ 
                height: '20px', 
                width: 'auto', 
                filter: 'brightness(0) invert(1)', 
                verticalAlign: 'middle', 
                marginLeft: '6px' 
              }} 
            />
          </div>

          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
