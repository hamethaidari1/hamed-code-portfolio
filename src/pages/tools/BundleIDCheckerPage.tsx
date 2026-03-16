import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Fingerprint, Search, ShieldCheck, ShieldAlert, AlertCircle, Apple } from "lucide-react";
import Navbar from "../../components/Navbar";

const BundleIDCheckerPage = () => {
  const [bundleId, setBundleId] = useState("");
  const [result, setResult] = useState<{ isValid: boolean; message: string; conventions: string[] } | null>(null);

  const validateBundleId = (id: string) => {
    if (!id.trim()) {
      setResult(null);
      return;
    }

    const pattern = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i;
    const isValidFormat = pattern.test(id);
    
    let conventions = [];
    if (id.toLowerCase().startsWith("com.apple.")) conventions.push("⚠️ Reserved: Starts with com.apple");
    if (id.split('.').length < 3) conventions.push("💡 Tip: Apple recommends at least 3 parts (e.g. com.company.app)");
    if (/[A-Z]/.test(id)) conventions.push("💡 Tip: Lowercase is preferred for bundle identifiers");
    if (id.length > 155) conventions.push("❌ Error: Identifier too long (max 155 chars)");

    if (!isValidFormat) {
      setResult({ isValid: false, message: "Invalid Format: Must follow reverse-DNS notation (e.g. com.yourcompany.appname)", conventions });
    } else {
      setResult({ isValid: true, message: "Valid Identifier Format", conventions });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.trim();
    setBundleId(val);
    validateBundleId(val);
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
              <Fingerprint size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Bundle ID Checker</h1>
              <p className="text-white/40 text-sm">Validate iOS App IDs against Apple's naming conventions.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <Apple className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" size={20} />
              <input
                type="text"
                value={bundleId}
                onChange={handleInputChange}
                placeholder="com.mycompany.myapp"
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-14 py-5 text-xl font-mono text-primary outline-none focus:border-primary/50 transition-all"
              />
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-8 rounded-3xl border-2 ${
                  result.isValid ? "bg-green-500/5 border-green-500/20" : "bg-red-500/5 border-red-500/20"
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-2xl ${result.isValid ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {result.isValid ? <ShieldCheck size={32} /> : <ShieldAlert size={32} />}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${result.isValid ? "text-green-400" : "text-red-400"}`}>
                      {result.message}
                    </h3>
                    <p className="text-white/40 text-sm">Reviewing Bundle ID against App Store Connect rules.</p>
                  </div>
                </div>

                {result.conventions.length > 0 && (
                  <div className="space-y-3 pt-6 border-t border-white/5">
                    {result.conventions.map((note, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <AlertCircle size={14} className="mt-1 flex-shrink-0 text-white/20" />
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-4">
              <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">Recommended Format</h4>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 bg-black/40 rounded-lg text-xs font-mono text-primary">com</div>
                <div className="text-white/20">.</div>
                <div className="px-3 py-1 bg-black/40 rounded-lg text-xs font-mono text-primary">organization</div>
                <div className="text-white/20">.</div>
                <div className="px-3 py-1 bg-black/40 rounded-lg text-xs font-mono text-primary">appname</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BundleIDCheckerPage;
