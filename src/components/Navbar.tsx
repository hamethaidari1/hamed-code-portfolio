import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield, Terminal, ChevronDown, LogOut, User, Settings, Globe } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const navLinks = [
    { label: t("common.home"), href: "/", isAnchor: true, anchorId: "hero" },
    { label: t("common.services"), href: "/", isAnchor: true, anchorId: "services" },
    { label: t("common.cybersecurity"), href: "/cybersecurity", isDropdown: true },
    { label: t("common.tools"), href: "/cybersecurity", isDropdown: true },
    { label: t("common.blog"), href: "/blog" },
    { label: t("common.contact"), href: "/", isAnchor: true, anchorId: "contact" },
  ];

  const cyberCategories = [
    {
      title: t("common.threatAnalysis"),
      items: [
        { id: "ip", label: "🌍 IP Lookup", href: "/cybersecurity/ip-lookup" },
        { id: "domain", label: "🌐 Domain Checker", href: "/cybersecurity/domain-checker" },
        { id: "url", label: "🌍 URL Scanner", href: "/cybersecurity/url-scanner" },
        { id: "email", label: "📧 Email Checker", href: "/cybersecurity/email-checker" },
      ]
    }
  ];

  const toolCategories = [
    {
      title: t("common.securityTools"),
      items: [
        { id: "pass", label: "Password Generator", href: "/tools/password-generator" },
        { id: "hash", label: "Hash Generator", href: "/tools/hash-generator" },
        { id: "jwt", label: "JWT Decoder", href: "/tools/jwt-decoder" },
        { id: "b64", label: "Base64 Encoder", href: "/tools/base64-encoder" },
      ]
    },
    {
      title: t("common.webDevTools"),
      items: [
        { id: "json", label: "JSON Formatter", href: "/tools/json-formatter" },
        { id: "regex", label: "Regex Tester", href: "/tools/regex-tester" },
        { id: "dns", label: "DNS Lookup", href: "/tools/dns-lookup" },
        { id: "css", label: "CSS Minifier", href: "/tools/css-minifier" },
      ]
    },
    {
      title: t("common.iosDevTools"),
      items: [
        { id: "size", label: "App Size Calculator", href: "/tools/app-size-calculator" },
        { id: "bundle", label: "Bundle ID Checker", href: "/tools/bundle-id-checker" },
        { id: "swift", label: "Swift Code Formatter", href: "/tools/swift-formatter" },
        { id: "plist", label: "Plist Viewer", href: "/tools/plist-viewer" },
      ]
    }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (link: any, e: any) => {
    if (link.isAnchor) {
      if (location.pathname === "/") {
        e.preventDefault();
        const el = document.getElementById(link.anchorId);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileOpen(false);
    setActiveMobileDropdown(null);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setProfileOpen(false);
    setMobileOpen(false);
  };

  const getInitials = (name: string) => {
    return (name || '').substring(0, 2).toUpperCase();
  };

  const handleLanguageSubmit = () => {
    const newLang = i18n.language === 'en' ? 'fa' : 'en';
    localStorage.setItem('i18nextLng', newLang);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ overflow: 'visible !important' as any }}
      className={`fixed top-0 left-0 right-0 z-[99999] transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0f1e]/80 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-full relative" style={{ overflow: 'visible !important' as any }}>
        <Link to="/" className="flex items-center gap-2 group" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '20px', fontWeight: 700, letterSpacing: '2px', textShadow: '0 0 15px rgba(124, 58, 237, 0.6)' }}>
          <span className="text-[#7C3AED]">HAMED.</span>
          <span className="text-white">CODE</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1" style={{ overflow: 'visible !important' as any }}>
          {navLinks.map((link) => (
            <div 
              key={link.label} 
              className="relative"
              onMouseEnter={() => link.isDropdown && setHoveredLink(link.label)}
              onMouseLeave={() => setHoveredLink(null)}
              style={{ overflow: 'visible !important' as any }}
            >
              <Link
                to={link.href}
                onClick={(e) => handleLinkClick(link, e)}
                className="px-4 py-2 text-sm font-medium text-white/70 hover:text-[#A78BFA] transition-all flex items-center gap-1 group"
              >
                {link.label}
                {link.isDropdown && <ChevronDown size={14} className={`transition-transform ${hoveredLink === link.label ? 'rotate-180' : ''}`} />}
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#7C3AED] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>

              {/* Dropdown Menu */}
              {link.isDropdown && (
                <AnimatePresence>
                  {hoveredLink === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      style={{ 
                        position: 'absolute',
                        top: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 99999,
                        overflow: 'visible'
                      }}
                      className="pt-4"
                    >
                      <div 
                        className="bg-[#0a0f1d]/98 backdrop-blur-2xl border border-white/15 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-visible"
                        style={{ width: '680px' }}
                      >
                        <div className={`grid ${hoveredLink === "Cybersecurity" ? "grid-cols-1" : "grid-cols-3"} w-full`}>
                          {(hoveredLink === "Cybersecurity" ? cyberCategories : toolCategories).map((cat, idx, arr) => (
                            <div 
                              key={cat.title} 
                              className={`py-5 px-4 ${
                                idx !== arr.length - 1 ? "border-r border-white/5" : ""
                              }`}
                              style={{ minWidth: hoveredLink === "Cybersecurity" ? "280px" : "auto" }}
                            >
                              <h4 className="text-[10px] font-bold text-[#7C3AED] uppercase tracking-[0.15em] mb-4 pb-2 border-b border-[#7C3AED]/20 whitespace-nowrap">
                                {cat.title}
                              </h4>
                              <div className="flex flex-col gap-1">
                                {cat.items.map((item) => (
                                  <Link
                                    key={item.id}
                                    to={item.href}
                                    className="block py-2 px-3 rounded-lg text-[13px] text-white/60 hover:text-[#A78BFA] hover:bg-[#7C3AED]/10 transition-all whitespace-nowrap"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}

          {/* Language Switcher */}
          <div className="ml-4 flex items-center">
            <form 
              action={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/set-language`} 
              method="POST" 
              className="flex items-center"
              onSubmit={handleLanguageSubmit}
            >
              <input type="hidden" name="language" value={i18n.language === 'en' ? 'fa' : 'en'} />
              <button 
                type="submit"
                className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#7C3AED]/30 transition-all flex items-center gap-2 group"
                title={i18n.language === 'en' ? "Persian" : "English"}
              >
                <Globe size={18} className="text-white/60 group-hover:text-[#7C3AED]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white">
                  {i18n.language === 'en' ? "FA" : "EN"}
                </span>
              </button>
            </form>
          </div>

          {user ? (
            <div className="relative ml-4 pl-4 border-l border-white/10" style={{ overflow: 'visible' }}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-black transition-all">
                  {getInitials(user.username)}
                </div>
                <span className="text-sm font-medium text-white/80 group-hover:text-primary transition-colors">
                  {user.username}
                </span>
                <ChevronDown size={14} className={`text-white/40 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-0" onClick={() => setProfileOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 min-w-[200px] bg-[#0a0f1e]/95 backdrop-blur-xl border border-white/10 rounded-xl py-2 shadow-2xl z-[10000] overflow-hidden"
                    >
                      <Link 
                        to="/dashboard" 
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-6 py-3 text-sm text-white/70 hover:text-primary hover:bg-white/5 transition-all"
                      >
                        <User size={16} />
                        {t("common.profile")}
                      </Link>
                      {user.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-6 py-3 text-sm text-white/70 hover:text-primary hover:bg-white/5 transition-all"
                        >
                          <Settings size={16} />
                          {t("common.adminPanel")}
                        </Link>
                      )}
                      <div className="h-px bg-white/5 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-6 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-all"
                      >
                        <LogOut size={16} />
                        {t("common.logout")}
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="ml-4 flex items-center gap-2">
              <Link
                to="/login"
                className="px-[18px] py-[7px] rounded-[8px] border border-[#7C3AED]/40 text-[#A78BFA] text-[14px] bg-transparent hover:bg-[#7C3AED]/10 transition-all"
              >
                {t("common.login")}
              </Link>
              <Link
                to="/register"
                className="px-[18px] py-[7px] rounded-[8px] text-white font-semibold text-[14px] bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all"
              >
                {t("common.signUp")}
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <form 
            action={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/set-language`} 
            method="POST"
            onSubmit={handleLanguageSubmit}
          >
            <input type="hidden" name="language" value={i18n.language === 'en' ? 'fa' : 'en'} />
            <button type="submit" className="p-2 text-white/70">
              <Globe size={20} />
            </button>
          </form>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#0a0f1e] backdrop-blur-2xl border-b border-white/10 overflow-visible shadow-2xl z-[1000]"
          >
            <div className="flex flex-col gap-2 px-6 py-8">
              {user && (
                <div className="mb-6 pb-6 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-sm font-bold text-primary">
                      {getInitials(user.username)}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">IDENTIFIED_OPERATIVE</span>
                      <span className="text-lg font-bold text-primary">{user.username}</span>
                    </div>
                  </div>
                  <button onClick={handleLogout} className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                    <LogOut size={20} />
                  </button>
                </div>
              )}

              {navLinks.map((link, i) => (
                <div key={link.label} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex-1"
                    >
                      <Link
                        to={link.href}
                        onClick={(e) => {
                          if (link.isDropdown) {
                            e.preventDefault();
                            setActiveMobileDropdown(activeMobileDropdown === link.label ? null : link.label);
                          } else {
                            handleLinkClick(link, e);
                          }
                        }}
                        className="text-lg font-semibold text-white/80 hover:text-primary py-3 px-4 rounded-xl hover:bg-white/5 transition-all w-full flex items-center justify-between group"
                      >
                        {link.label}
                        {link.isDropdown ? (
                          <ChevronDown size={20} className={`transition-transform ${activeMobileDropdown === link.label ? 'rotate-180' : ''}`} />
                        ) : (
                          <Terminal className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                        )}
                      </Link>
                    </motion.div>
                  </div>
                  
                  {link.isDropdown && (
                    <AnimatePresence>
                      {activeMobileDropdown === link.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden flex flex-col gap-6 pt-6 pb-2"
                        >
                          {(link.label === "Cybersecurity" ? cyberCategories : toolCategories).map((cat) => (
                            <div key={cat.title} className="px-4">
                              <h4 className="text-[10px] font-bold text-[#7C3AED] uppercase tracking-widest mb-3 pb-1 border-b border-[#7C3AED]/20 whitespace-nowrap">
                                {cat.title}
                              </h4>
                              <div className="grid grid-cols-1 gap-1">
                                {cat.items.map((item) => (
                                  <Link
                                    key={item.id}
                                    to={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-left py-3 px-4 text-white/70 hover:text-[#A78BFA] hover:bg-[#7C3AED]/10 transition-all text-sm font-medium rounded-xl whitespace-nowrap"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}

              {!user && (
                <div className="mt-4 flex gap-2 w-full">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 px-[18px] py-[7px] rounded-[8px] border border-[#7C3AED]/40 text-[#A78BFA] text-[14px] text-center bg-transparent hover:bg-[#7C3AED]/10 transition-all"
                  >
                    {t("common.login")}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 px-[18px] py-[7px] rounded-[8px] text-white font-semibold text-[14px] text-center bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all"
                  >
                    {t("common.signUp")}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

