import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Scissors, Copy, CheckCircle2, FileText, Zap } from "lucide-react";
import Navbar from "../../components/Navbar";

const CSSMinifierPage = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState({ original: 0, minified: 0, savings: 0 });
  const [copied, setCopied] = useState(false);

  const minifyCSS = () => {
    if (!input.trim()) return;

    // Basic minification logic:
    // Remove comments, whitespace, and extra semicolons
    const minified = input
      .replace(/\/\*[\s\S]*?\*\//g, "") // Remove comments
      .replace(/\s+/g, " ") // Collapse whitespace
      .replace(/\s*([\{\};:,])\s*/g, "$1") // Remove spaces around delimiters
      .replace(/;}/g, "}") // Remove last semicolon in block
      .trim();

    setOutput(minified);
    
    const originalSize = new Blob([input]).size;
    const minifiedSize = new Blob([minified]).size;
    const savings = originalSize > 0 ? ((originalSize - minifiedSize) / originalSize) * 100 : 0;
    
    setStats({
      original: originalSize,
      minified: minifiedSize,
      savings: Math.round(savings)
    });
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#060a16] text-white pt-32 pb-20 px-4">
      <Navbar />
      <div className="max-w-5xl mx-auto">
        <Link to="/cybersecurity" className="inline-flex items-center gap-2 text-white/40 hover:text-primary transition-colors mb-8 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Tools</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Scissors size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">CSS Minifier</h1>
              <p className="text-white/40 text-sm">Compress your CSS code for faster load times.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-white/60">Raw CSS</label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder=".container { padding: 20px; color: #fff; }"
                  className="w-full h-80 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all resize-none font-mono text-xs"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white/60">Minified CSS</label>
                  {output && (
                    <button
                      onClick={copyToClipboard}
                      className={`flex items-center gap-2 text-xs font-bold transition-all ${
                        copied ? "text-green-400" : "text-primary hover:text-[#00d5df]"
                      }`}
                    >
                      {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                      {copied ? "Copied!" : "Copy Minified"}
                    </button>
                  )}
                </div>
                <div className="w-full h-80 bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-primary font-mono text-xs overflow-auto break-all">
                  {output || <span className="text-white/20 italic">Output will appear here...</span>}
                </div>
              </div>
            </div>

            {output && (
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-1">Original Size</p>
                  <p className="text-xl font-bold">{stats.original} B</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-1">Minified Size</p>
                  <p className="text-xl font-bold text-primary">{stats.minified} B</p>
                </div>
                <div className="bg-green-400/10 rounded-2xl p-4 border border-green-400/20">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-green-400/60 mb-1">Total Savings</p>
                  <p className="text-xl font-bold text-green-400">{stats.savings}%</p>
                </div>
              </div>
            )}

            <button
              onClick={minifyCSS}
              className="w-full py-5 bg-primary text-black font-bold rounded-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(0,245,255,0.2)]"
            >
              <Zap size={20} />
              Minify CSS Code
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CSSMinifierPage;
