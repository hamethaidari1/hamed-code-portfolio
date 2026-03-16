import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Code2, Copy, CheckCircle2, FileCode, Zap, Sparkles } from "lucide-react";
import Navbar from "../../components/Navbar";

const SwiftFormatterPage = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const formatSwift = () => {
    if (!input.trim()) return;

    // Simplified Swift formatting logic
    let lines = input.split('\n');
    let indentLevel = 0;
    const indentSize = 4;

    const formattedLines = lines.map(line => {
      let trimmed = line.trim();
      
      // Decrease indent for closing braces before calculating line padding
      if (trimmed.startsWith('}')) {
        indentLevel = Math.max(0, indentLevel - 1);
      }

      const padding = ' '.repeat(indentLevel * indentSize);
      const result = padding + trimmed;

      // Increase indent for opening braces
      if (trimmed.endsWith('{')) {
        indentLevel += 1;
      }

      return result;
    });

    setOutput(formattedLines.join('\n'));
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
      <div className="max-w-6xl mx-auto">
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
              <Code2 size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Swift Formatter</h1>
              <p className="text-white/40 text-sm">Beautify and indent your Swift source code.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                <FileCode size={14} /> Input Code
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="func hello() { print('Swift!') }"
                className="w-full h-[500px] bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white/80 outline-none focus:border-primary/50 transition-all resize-none font-mono text-xs"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles size={14} /> Formatted Code
                </label>
                {output && (
                  <button
                    onClick={copyToClipboard}
                    className={`flex items-center gap-2 text-xs font-bold transition-all ${
                      copied ? "text-green-400" : "text-primary hover:text-[#00d5df]"
                    }`}
                  >
                    {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy Output"}
                  </button>
                )}
              </div>
              <div className="w-full h-[500px] bg-black/60 border border-white/10 rounded-2xl px-6 py-4 text-primary font-mono text-xs overflow-auto whitespace-pre">
                {output || <span className="text-white/20 italic">Click Beautify to see result...</span>}
              </div>
            </div>
          </div>

          <button
            onClick={formatSwift}
            className="w-full py-5 bg-primary text-black font-bold rounded-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(0,245,255,0.2)]"
          >
            <Zap size={20} />
            Beautify Swift Code
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default SwiftFormatterPage;
