import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Binary, Copy, RefreshCw, CheckCircle2 } from "lucide-react";
import Navbar from "../../components/Navbar";

const Base64EncoderPage = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const handleEncode = () => {
    try {
      setOutput(btoa(input));
    } catch (e) {
      setOutput("Error: Invalid characters for Base64 encoding.");
    }
  };

  const handleDecode = () => {
    try {
      setOutput(atob(input));
    } catch (e) {
      setOutput("Error: Invalid Base64 string.");
    }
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
              <Binary size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Base64 Encoder</h1>
              <p className="text-white/40 text-sm">Safely encode and decode strings to Base64 format.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-white/60">Input String</label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter text here..."
                  className="w-full h-64 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all resize-none font-mono"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white/60">Result</label>
                  {output && !output.startsWith("Error") && (
                    <button
                      onClick={copyToClipboard}
                      className={`flex items-center gap-2 text-xs font-bold transition-all ${
                        copied ? "text-green-400" : "text-primary hover:text-[#00d5df]"
                      }`}
                    >
                      {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                      {copied ? "Copied!" : "Copy Result"}
                    </button>
                  )}
                </div>
                <div className="w-full h-64 bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm overflow-auto break-all">
                  {output || <span className="text-white/20 italic">Output will appear here...</span>}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleEncode}
                className="flex-1 py-4 bg-primary text-black font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,245,255,0.2)]"
              >
                Encode to Base64
              </button>
              <button
                onClick={handleDecode}
                className="flex-1 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Decode Base64
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Base64EncoderPage;
