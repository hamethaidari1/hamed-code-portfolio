import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Lock, Copy, RefreshCw, Shield, ShieldCheck, ShieldAlert } from "lucide-react";
import Navbar from "../../components/Navbar";

const PasswordGeneratorPage = () => {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState({ score: 0, label: "Weak", color: "text-red-400" });
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = "";
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) charset += "0123456789";
    if (includeSymbols) charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (charset === "") return;

    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
      generatedPassword += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(generatedPassword);
    calculateStrength(generatedPassword);
  };

  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length > 8) score += 1;
    if (pwd.length > 12) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score < 2) setStrength({ score, label: "Weak", color: "text-red-400" });
    else if (score < 4) setStrength({ score, label: "Medium", color: "text-yellow-400" });
    else setStrength({ score, label: "Strong", color: "text-green-400" });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    generatePassword();
  }, []);

  return (
    <div className="min-h-screen bg-[#060a16] text-white pt-32 pb-20 px-4">
      <Navbar />
      <div className="max-w-2xl mx-auto">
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
              <Lock size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Password Generator</h1>
              <p className="text-white/40 text-sm">Create secure, cryptographically strong passwords.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="relative">
              <input
                type="text"
                readOnly
                value={password}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-xl font-mono text-primary outline-none focus:border-primary/50 transition-all"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
                <button
                  onClick={generatePassword}
                  className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
                  title="Regenerate"
                >
                  <RefreshCw size={20} />
                </button>
                <button
                  onClick={copyToClipboard}
                  className={`p-3 rounded-lg transition-all ${copied ? 'bg-green-500/20 text-green-400' : 'bg-white/5 hover:bg-white/10 text-white/60 hover:text-white'}`}
                  title="Copy"
                >
                  <Copy size={20} />
                </button>
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white/60">Strength</span>
                <div className={`flex items-center gap-2 text-sm font-bold ${strength.color}`}>
                  {strength.score >= 4 ? <ShieldCheck size={16} /> : strength.score >= 2 ? <Shield size={16} /> : <ShieldAlert size={16} />}
                  {strength.label}
                </div>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(strength.score / 5) * 100}%` }}
                  className={`h-full bg-current ${strength.color}`}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-white/80">Length: {length}</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Uppercase (A-Z)", state: includeUppercase, setter: setIncludeUppercase },
                  { label: "Lowercase (a-z)", state: includeLowercase, setter: setIncludeLowercase },
                  { label: "Numbers (0-9)", state: includeNumbers, setter: setIncludeNumbers },
                  { label: "Symbols (!@#$)", state: includeSymbols, setter: setIncludeSymbols },
                ].map((option) => (
                  <button
                    key={option.label}
                    onClick={() => option.setter(!option.state)}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                      option.state
                        ? "bg-primary/10 border-primary/30 text-primary"
                        : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    <span className="text-sm font-medium">{option.label}</span>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      option.state ? "bg-primary border-primary" : "border-white/20"
                    }`}>
                      {option.state && <div className="w-2.5 h-2.5 bg-black rounded-sm" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={generatePassword}
              className="w-full py-5 rounded-2xl bg-primary text-black font-bold text-lg hover:bg-[#00d5df] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(0,245,255,0.3)]"
            >
              Generate Secure Password
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PasswordGeneratorPage;
