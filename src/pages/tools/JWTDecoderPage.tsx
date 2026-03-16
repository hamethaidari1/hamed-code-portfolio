import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Code, User, Calendar, ShieldCheck, ShieldAlert, AlertTriangle } from "lucide-react";
import Navbar from "../../components/Navbar";

const JWTDecoderPage = () => {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<any>(null);
  const [error, setError] = useState("");

  const decodeJWT = (token: string) => {
    try {
      if (!token) {
        setDecoded(null);
        setError("");
        return;
      }

      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error("Invalid JWT: It must contain 3 parts separated by dots.");
      }

      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));

      const isExpired = payload.exp ? Date.now() >= payload.exp * 1000 : false;
      const expDate = payload.exp ? new Date(payload.exp * 1000).toLocaleString() : "No expiry";

      setDecoded({ header, payload, isExpired, expDate });
      setError("");
    } catch (err: any) {
      setDecoded(null);
      setError(err.message || "Failed to decode token");
    }
  };

  const handleTokenChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value.trim();
    setToken(val);
    decodeJWT(val);
  };

  const renderSection = (title: string, data: any, icon: any) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[#00f5ff]">
        {icon}
        <h3 className="text-sm font-bold uppercase tracking-widest">{title}</h3>
      </div>
      <div className="bg-black/60 border border-white/10 rounded-2xl p-6 font-mono text-sm overflow-x-auto">
        <pre className="text-white/80">{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  );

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
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl mb-8"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Code size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">JWT Decoder</h1>
              <p className="text-white/40 text-sm">Inspect and debug JSON Web Tokens.</p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-white/60">Paste JWT Token</label>
            <textarea
              value={token}
              onChange={handleTokenChange}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              className="w-full h-32 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all resize-none break-all font-mono text-xs"
            />
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 p-3 rounded-xl">
                <AlertTriangle size={16} />
                {error}
              </div>
            )}
          </div>
        </motion.div>

        <AnimatePresence>
          {decoded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className={`p-6 rounded-3xl border ${decoded.isExpired ? 'bg-red-400/5 border-red-400/20 text-red-400' : 'bg-green-400/5 border-green-400/20 text-green-400'} flex items-center justify-between`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-current/10">
                      {decoded.isExpired ? <ShieldAlert size={24} /> : <ShieldCheck size={24} />}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold opacity-60">Status</p>
                      <p className="text-lg font-bold">{decoded.isExpired ? 'Expired' : 'Valid/Active'}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-white/80 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/10">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold opacity-60">Expires On</p>
                      <p className="text-lg font-bold font-mono text-primary">{decoded.expDate}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {renderSection("Header", decoded.header, <ShieldCheck size={18} />)}
                {renderSection("Payload", decoded.payload, <User size={18} />)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default JWTDecoderPage;
