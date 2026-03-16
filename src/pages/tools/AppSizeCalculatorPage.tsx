import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Smartphone, Calculator, Box, HardDrive, Info } from "lucide-react";
import Navbar from "../../components/Navbar";

const AppSizeCalculatorPage = () => {
  const [assetsSize, setAssetsSize] = useState<number>(0);
  const [codeSize, setCodeSize] = useState<number>(0);
  const [isLipo, setIsLipo] = useState(true);

  const calculateTotal = () => {
    // Basic estimation: code + assets + overhead
    // Lipo (Universal/Fat binary) multiplies code size roughly by architecture count (arm64, x86_64)
    const multiplier = isLipo ? 1.8 : 1; 
    const estimatedCode = codeSize * multiplier;
    const totalMB = estimatedCode + assetsSize;
    // App Store overhead (signing, metadata, etc.) roughly 15-20%
    return Math.round(totalMB * 1.15);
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
            <div className="w-12 h-12 rounded-2xl bg-[#00f5ff]/10 border border-[#00f5ff]/20 flex items-center justify-center text-[#00f5ff]">
              <Smartphone size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">App Size Calculator</h1>
              <p className="text-white/40 text-sm">Estimate final App Store binary size for iOS apps.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-white/60">
                  <Box size={16} />
                  Assets Size (MB)
                </label>
                <input
                  type="number"
                  value={assetsSize || ""}
                  onChange={(e) => setAssetsSize(parseFloat(e.target.value) || 0)}
                  placeholder="e.g. 50"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-primary outline-none focus:border-primary/50 transition-all font-mono"
                />
                <p className="text-[10px] text-white/20 italic">Includes images, videos, storyboards, etc.</p>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-white/60">
                  <HardDrive size={16} />
                  Source Code Size (MB)
                </label>
                <input
                  type="number"
                  value={codeSize || ""}
                  onChange={(e) => setCodeSize(parseFloat(e.target.value) || 0)}
                  placeholder="e.g. 10"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-primary outline-none focus:border-primary/50 transition-all font-mono"
                />
                <p className="text-[10px] text-white/20 italic">Pre-compiled Swift/Objective-C source files.</p>
              </div>
            </div>

            <button
              onClick={() => setIsLipo(!isLipo)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                isLipo ? "bg-primary/10 border-primary/30 text-primary" : "bg-white/5 border-white/10 text-white/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <Box size={20} />
                <div className="text-left">
                  <p className="text-sm font-bold">Universal (Fat) Binary</p>
                  <p className="text-[10px] opacity-60">Generate sliced assets for all architectures</p>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full relative transition-[background] ${isLipo ? 'bg-primary' : 'bg-white/10'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-black rounded-full transition-all ${isLipo ? 'left-7' : 'left-1'}`} />
              </div>
            </button>

            <div className="bg-[#00f5ff]/5 border border-[#00f5ff]/10 rounded-3xl p-8 text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
              <Calculator size={32} className="mx-auto text-primary mb-4 opacity-20 group-hover:opacity-100 transition-opacity" />
              <p className="text-sm font-medium text-white/40 mb-1">Estimated App Store Size</p>
              <h2 className="text-5xl font-black text-primary drop-shadow-[0_0_15px_rgba(0,245,255,0.3)]">
                ~ {calculateTotal()} MB
              </h2>
              <div className="mt-6 flex items-center justify-center gap-4 text-[11px] text-white/30 uppercase tracking-widest font-bold">
                <span className="flex items-center gap-1"><CheckCircleize size={10} /> Apple Approval</span>
                <span className="flex items-center gap-1"><Info size={10} /> Sliced for device</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const CheckCircleize = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

export default AppSizeCalculatorPage;
