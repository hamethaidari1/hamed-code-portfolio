import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Search, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import Navbar from "../../components/Navbar";

const RegexTesterPage = () => {
  const [pattern, setPattern] = useState("");
  const [testString, setTestString] = useState("");
  const [flags, setFlags] = useState("g");
  const [matches, setMatches] = useState<any[]>([]);
  const [error, setError] = useState("");

  const testRegex = () => {
    if (!pattern) {
      setMatches([]);
      setError("");
      return;
    }

    try {
      const regex = new RegExp(pattern, flags);
      const allMatches = Array.from(testString.matchAll(regex));
      setMatches(allMatches);
      setError("");
    } catch (e: any) {
      setError(e.message);
      setMatches([]);
    }
  };

  useEffect(() => {
    testRegex();
  }, [pattern, testString, flags]);

  const highlightMatches = () => {
    if (matches.length === 0) return testString;

    let result = [];
    let lastIndex = 0;

    matches.forEach((match, i) => {
      // Add text before match
      result.push(testString.substring(lastIndex, match.index!));
      // Add highlighted match
      result.push(
        <span key={i} className="bg-primary/30 text-primary border-b border-primary px-0.5 rounded-sm">
          {match[0]}
        </span>
      );
      lastIndex = match.index! + match[0].length;
    });

    result.push(testString.substring(lastIndex));
    return result;
  };

  return (
    <div className="min-h-screen bg-[#060a16] text-white pt-32 pb-20 px-4">
      <Navbar />
      <div className="max-w-4xl mx-auto">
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
              <Search size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Regex Tester</h1>
              <p className="text-white/40 text-sm">Test and debug regular expressions in real-time.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3 space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Regular Expression</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 text-lg">/</span>
                  <input
                    type="text"
                    value={pattern}
                    onChange={(e) => setPattern(e.target.value)}
                    placeholder="[a-zA-Z]+"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-8 py-4 text-primary font-mono outline-none focus:border-primary/50 transition-all"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 text-lg">/</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Flags</label>
                <input
                  type="text"
                  value={flags}
                  onChange={(e) => setFlags(e.target.value)}
                  placeholder="gim"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-primary font-mono outline-none focus:border-primary/50 transition-all text-center"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/5 p-3 rounded-xl border border-red-400/10">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Test String</label>
              <textarea
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
                placeholder="Insert text to test here..."
                className="w-full h-48 bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-white/80 font-mono outline-none focus:border-primary/50 transition-all resize-none"
              />
            </div>

            <div className="pt-6 border-t border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white/60">Real-time Preview</span>
                <span className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                  <Sparkles size={12} />
                  {matches.length} matches found
                </span>
              </div>
              <div className="w-full min-h-[120px] bg-black/60 border border-white/10 rounded-2xl p-6 font-mono text-sm text-white/60 whitespace-pre-wrap">
                {highlightMatches()}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegexTesterPage;
