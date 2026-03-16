import { useState } from "react";
import ToolPageLayout from "../../components/cybersecurity/ToolPageLayout";
import ToolCard from "../../components/cybersecurity/ToolCard";
import ResultBox from "../../components/cybersecurity/ResultBox";
import LoadingSpinner from "../../components/cybersecurity/LoadingSpinner";
import { Search } from "lucide-react";

// No API key needed for rdap.org

const DomainCheckerPage = () => {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCheck = async () => {
    if (!domain) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch(`https://rdap.org/domain/${domain.toLowerCase()}`);

      if (!response.ok) {
        if (response.status === 404) throw new Error("Domain not found in RDAP registry.");
        throw new Error("API request failed");
      }
      
      const data = await response.json();
      
      // Extract dates from events
      const regEvent = data.events?.find((e: any) => e.eventAction === "registration");
      const expEvent = data.events?.find((e: any) => e.eventAction === "expiration");
      
      // Extract registrar
      const registrarEntity = data.entities?.find((ent: any) => ent.roles?.includes("registrar"));
      let registrarName = "Unknown";
      if (registrarEntity?.vcardArray?.[1]) {
        const fnEntry = registrarEntity.vcardArray[1].find((entry: any) => entry[0] === "fn");
        if (fnEntry) registrarName = fnEntry[3];
      }

      setResult({
        "🌐 Domain": data.ldhName || domain,
        "📅 Registered": regEvent ? new Date(regEvent.eventDate).toLocaleDateString() : "Unknown",
        "⏰ Expires": expEvent ? new Date(expEvent.eventDate).toLocaleDateString() : "Unknown",
        "🏢 Registrar": registrarName,
        "✅ Status": data.status ? data.status[0].toUpperCase() : "ACTIVE"
      });
    } catch (err: any) {
      setError(err.message || "WHOIS lookup failed. Domain may be invalid or restricted.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="WHOIS Domain Detective"
      description="Access global registries to reveal ownership and registration metadata"
      icon={<Search size={64} />}
      breadcrumb="Domain Checker"
      howItWorks={[
        "Type the target domain name into the WHOIS terminal.",
        "Our engine initiates a handshake with official TLD registries.",
        "Ownership data, registration dates, and availability are centralized for you."
      ]}
      useCases={[
        "Verifying business registration and brand ownership",
        "Finding domain expiration dates for acquisitions",
        "Investigating the source of malicious web environments"
      ]}
    >
      <ToolCard>
        <div className="flex flex-col sm:flex-row gap-4 mb-2">
          <input
            type="text"
            placeholder="Enter domain (e.g. google.com)"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all font-mono"
          />
          <button
            onClick={handleCheck}
            disabled={loading}
            className="px-8 py-4 bg-primary text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all disabled:opacity-50 uppercase tracking-widest text-xs"
          >
            {loading ? "SEARCHING..." : "Check Domain"}
          </button>
        </div>
        
        {loading ? (
          <div className="mt-8">
            <LoadingSpinner />
          </div>
        ) : (
          <ResultBox 
            data={result} 
            error={error} 
            label="WHOIS_QUERY_RESULTS" 
            onReset={() => {setResult(null); setError(null); setDomain("");}}
          />
        )}
      </ToolCard>
    </ToolPageLayout>
  );
};

export default DomainCheckerPage;
