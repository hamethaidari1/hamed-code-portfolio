import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Hash, Copy, RefreshCw, Zap } from "lucide-react";
import Navbar from "../../components/Navbar";
import CryptoJS from "crypto-js";

const HashGeneratorPage = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [algorithm, setAlgorithm] = useState("SHA256");
  const [copied, setCopied] = useState(false);

  const algorithms = ["MD5", "SHA1", "SHA256", "SHA512"];

  const generateHash = (val: string, algo: string) => {
    if (!val) {
      setResult("");
      return;
    }
    let hashed = "";
    switch (algo) {
      case "MD5":
        hashed = CryptoJS.MD5(val).toString();
        break;
      case "SHA1":
        hashed = CryptoJS.SHA1(val).toString();
        break;
      case "SHA256":
        hashed = CryptoJS.SHA256(val).toString();
        break;
      case "SHA512":
        hashed = CryptoJS.SHA512(val).toString();
        break;
    }
    setResult(hashed);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    generateHash(val, algorithm);
  };

  const handleAlgoChange = (algo: string) => {
    setAlgorithm(algo);
    generateHash(input, algo);
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#060a16] text-white pt-32 pb-20 px-4">
      <Navbar />
      <div className="max-w-3xl mx-auto">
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
              <Hash size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Hash Generator</h1>
              <p className="text-white/40 text-sm">Convert text into secure cryptographic hashes.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-3">Input Text</label>
              <textarea
                value={input}
                onChange={handleInputChange}
                placeholder="Enter text to hash..."
                className="w-full h-32 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all resize-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {algorithms.map((algo) => (
                <button
                  key={algo}
                  onClick={() => handleAlgoChange(algo)}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all border ${
                    algorithm === algo
                      ? "bg-primary border-primary text-black shadow-[0_0_20px_rgba(0,245,255,0.3)]"
                      : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                  }`}
                >
                  {algo}
                </button>
              ))}
            </div>

            <div className="pt-6 border-t border-white/5">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-white/60">Generated {algorithm} Hash</label>
                {result && (
                  <button
                    onClick={copyToClipboard}
                    className={`flex items-center gap-2 text-xs font-bold transition-all ${
                      copied ? "text-green-400" : "text-primary hover:text-[#00d5df]"
                    }`}
                  >
                    {copied ? <Zap size={14} className="animate-bounce" /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy Result"}
                  </button>
                )}
              </div>
              <div className="relative group">
                <div className="w-full min-h-[100px] bg-black/60 border border-white/10 rounded-2xl p-6 font-mono text-sm text-primary break-all">
                  {result || <span className="text-white/20">Hash output will appear here...</span>}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HashGeneratorPage;
