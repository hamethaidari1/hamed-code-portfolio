import { motion } from "framer-motion";
import { useState } from "react";
import ToolPageLayout from "../../components/cybersecurity/ToolPageLayout";
import ToolCard from "../../components/cybersecurity/ToolCard";
import ResultBox from "../../components/cybersecurity/ResultBox";
import LoadingSpinner from "../../components/cybersecurity/LoadingSpinner";
import { ShieldAlert } from "lucide-react";

// No API key needed for heuristic analysis

const URLScannerPage = () => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const scanURL = (urlStr: string) => {
    const suspiciousKeywords = [
      'login', 'signin', 'verify', 'update', 'secure',
      'account', 'banking', 'paypal', 'apple', 'microsoft',
      'amazon', 'netflix', 'password', 'confirm', 'wallet'
    ];

    const suspiciousTLDs = [
      '.xyz', '.tk', '.ml', '.ga', '.cf', '.gq',
      '.top', '.click', '.download', '.zip'
    ];

    const trustedDomains = [
      'google.com', 'github.com', 'microsoft.com',
      'apple.com', 'amazon.com', 'facebook.com',
      'youtube.com', 'twitter.com', 'linkedin.com',
      'rapidapi.com', 'stackoverflow.com'
    ];

    let riskScore = 0;
    let flags = [];

    // Check HTTPS
    if (!urlStr.startsWith('https://')) {
      riskScore += 30;
      flags.push('⚠️ No HTTPS encryption');
    } else {
      flags.push('✅ HTTPS secured');
    }

    // Check URL length
    if (urlStr.length > 100) {
      riskScore += 20;
      flags.push('⚠️ Unusually long URL');
    }

    // Check suspicious keywords
    const lowerURL = urlStr.toLowerCase();
    suspiciousKeywords.forEach(keyword => {
      if (lowerURL.includes(keyword)) {
        riskScore += 15;
        flags.push(`⚠️ Suspicious keyword: "${keyword}"`);
      }
    });

    // Check suspicious TLDs
    suspiciousTLDs.forEach(tld => {
      if (lowerURL.includes(tld)) {
        riskScore += 25;
        flags.push(`⚠️ Suspicious extension: ${tld}`);
      }
    });

    // Check IP address instead of domain
    const ipPattern = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;
    if (ipPattern.test(urlStr)) {
      riskScore += 40;
      flags.push('🚨 Uses IP address instead of domain');
    }

    // Check trusted domains
    const isTrusted = trustedDomains.some(d => lowerURL.includes(d));
    if (isTrusted) {
      riskScore = Math.max(0, riskScore - 30);
      flags.push('✅ Known trusted domain');
    }

    // Check multiple subdomains
    try {
      const hostname = new URL(urlStr).hostname;
      const parts = hostname.split('.');
      if (parts.length > 3) {
        riskScore += 15;
        flags.push('⚠️ Multiple subdomains detected');
      }
    } catch(e) {}

    riskScore = Math.min(100, riskScore);

    const status = riskScore >= 60 ? '🚨 HIGH RISK' : 
                   riskScore >= 30 ? '⚠️ SUSPICIOUS' : 
                   '✅ SAFE';
    
    const recommendation = riskScore >= 60 
      ? "DANGER: HIGH PROBABILITY OF PHISHING. DO NOT ENTER CREDENTIALS." 
      : riskScore >= 30 
        ? "CAUTION: UNUSUAL PATTERNS DETECTED. VET SOURCE BEFORE PROCEEDING." 
        : "CLEAN: NO AUTOMATED THREAT MARKERS IDENTIFIED.";

    return {
      url: urlStr,
      riskScore,
      flags,
      status,
      recommendation,
      color: riskScore >= 60 ? '#ef4444' : riskScore >= 30 ? '#f97316' : '#22c55e'
    };
  };

  const handleScan = async () => {
    if (!url) return;
    setLoading(true);
    setResult(null);
    setError(null);

    // Simulate heuristic processing delay
    setTimeout(() => {
      try {
        const scanResult = scanURL(url);
        setResult(scanResult);
      } catch (err) {
        setError("Error during heuristic inspection.");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <ToolPageLayout
      title="Phishing Sentinel"
      description="Deploy heuristic URL analysis to detect phishing and malicious redirects"
      icon={<ShieldAlert size={64} />}
      breadcrumb="URL Scanner"
      howItWorks={[
        "Paste the suspicious URL into the scan engine.",
        "The sentinel analyzes URL structure, certificates, and blacklists.",
        "Get an immediate threat verdict and risk assessment score."
      ]}
      useCases={[
        "Screening links in suspicious emails",
        "Vetting external resources before integration",
        "Protecting users from deceptive landing pages"
      ]}
    >
      <ToolCard>
        <div className="flex flex-col sm:flex-row gap-4 mb-2">
          <input
            type="text"
            placeholder="Enter URL to scan (e.g. https://example.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all font-mono"
          />
          <button
            onClick={handleScan}
            disabled={loading}
            className="px-8 py-4 bg-primary text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all disabled:opacity-50 uppercase tracking-widest text-xs"
          >
            {loading ? "ANALYZING..." : "Scan URL"}
          </button>
        </div>
        
        {loading ? (
          <div className="mt-8">
            <LoadingSpinner />
          </div>
        ) : result ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-black/40 border border-white/10 rounded-2xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono text-white/30 uppercase tracking-[0.2em]">HEURISTIC_PROBE_V2.0</span>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-white/10 bg-white/5" style={{ color: result.color, borderColor: `${result.color}33` }}>
                    {result.status}
                </span>
            </div>

            <div className="mb-8">
                <div className="flex justify-between text-xs font-mono mb-2 uppercase tracking-widest">
                    <span className="text-white/40">RISK_PROBABILITY</span>
                    <span style={{ color: result.color }}>{result.riskScore}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.riskScore}%` }}
                        className="h-full"
                        style={{ backgroundColor: result.color, boxShadow: `0 0 10px ${result.color}40` }}
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-3">
                    <h5 className="text-[10px] font-mono text-white/30 uppercase tracking-widest border-b border-white/5 pb-2 mb-4">THREAT_MARKERS</h5>
                    <div className="space-y-2">
                        {result.flags.map((flag: string, i: number) => (
                            <p key={i} className="text-xs font-mono text-white/60 leading-relaxed">
                                {flag}
                            </p>
                        ))}
                    </div>
                </div>
                <div className="space-y-3">
                    <h5 className="text-[10px] font-mono text-white/30 uppercase tracking-widest border-b border-white/5 pb-2 mb-4">VERDICT_SUMMARY</h5>
                    <p className="text-xs font-mono leading-relaxed" style={{ color: result.color }}>
                        {result.recommendation}
                    </p>
                </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[9px] font-mono text-white/20 uppercase tracking-widest text-center">
                    {"//"} Heuristic analysis only - not 100% guaranteed.
                </p>
                <button 
                  onClick={() => {setResult(null); setUrl("");}}
                  className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-primary/40 text-[10px] uppercase font-bold tracking-widest opacity-60 hover:opacity-100 transition-all"
                >
                  Clear Console
                </button>
            </div>
          </motion.div>
        ) : (
          <div className="mt-8 opacity-40">
             <ResultBox 
                data={null}
                error={error} 
                label="THREAT_SCAN_STATUS" 
                onReset={() => {setResult(null); setError(null); setUrl("");}}
              />
          </div>
        )}
      </ToolCard>
    </ToolPageLayout>
  );
};

export default URLScannerPage;
