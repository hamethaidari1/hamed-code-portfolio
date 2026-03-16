import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Globe, Search, Terminal, Loader2, Info, AlertCircle } from "lucide-react";
import Navbar from "../../components/Navbar";

const DNSLookupPage = () => {
  const [domain, setDomain] = useState("");
  const [type, setType] = useState("A");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const recordTypes = ["A", "MX", "TXT", "CNAME", "NS", "SOA"];

  const handleLookup = async () => {
    if (!domain) return;
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch(`https://dns.google/resolve?name=${domain}&type=${type}`);
      const data = await response.json();

      if (data.Status === 0 && data.Answer) {
        setResults(data.Answer);
      } else if (data.Status !== 0) {
        setError(`DNS Error: Return code ${data.Status}`);
      } else {
        setError("No records found for this type.");
      }
    } catch (err) {
      setError("Failed to connect to Google DNS API.");
    } finally {
      setLoading(false);
    }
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
              <Globe size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">DNS Lookup</h1>
              <p className="text-white/40 text-sm">Query Google Public DNS records globally.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="example.com"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-12 py-4 text-white outline-none focus:border-primary/50 transition-all font-mono"
              />
            </div>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-black/40 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-primary/50 transition-all cursor-pointer font-bold"
            >
              {recordTypes.map((t) => (
                <option key={t} value={t} className="bg-[#0a0f1e] text-white">
                  {t}
                </option>
              ))}
            </select>
            <button
              onClick={handleLookup}
              disabled={loading}
              className="px-8 py-4 bg-primary text-black font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,255,0.2)]"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
              Lookup
            </button>
          </div>

          <div className="bg-black/80 rounded-2xl border border-white/10 p-6 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2 text-white/40">
              <Terminal size={14} />
              <span className="text-[10px] uppercase tracking-widest font-bold">DNS_RESOLVER_OUTPUT</span>
            </div>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-white/20">
                <Loader2 size={32} className="animate-spin" />
                <p>Querying 8.8.8.8...</p>
              </div>
            ) : error ? (
              <div className="text-red-400 py-4 flex items-center gap-2">
                <AlertCircle size={16} />
                {error}
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-4">
                {results.map((record, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors px-2 rounded-lg group">
                    <div className="text-white/40 group-hover:text-primary transition-colors">{record.name}</div>
                    <div className="text-primary font-bold">IN {type}</div>
                    <div className="text-white/40">TTL {record.TTL}</div>
                    <div className="text-white md:text-right break-all">{record.data}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-3 py-12 text-white/20 justify-center italic">
                <Info size={16} />
                Run a query to see DNS records.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DNSLookupPage;
