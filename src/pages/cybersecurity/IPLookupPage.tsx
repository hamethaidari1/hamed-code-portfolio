import { useState } from "react";
import ToolPageLayout from "../../components/cybersecurity/ToolPageLayout";
import ToolCard from "../../components/cybersecurity/ToolCard";
import ResultBox from "../../components/cybersecurity/ResultBox";
import LoadingSpinner from "../../components/cybersecurity/LoadingSpinner";
import { Globe } from "lucide-react";

// No API key needed for ip-api.com

const IPLookupPage = () => {
  const [ip, setIp] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleLookup = async () => {
    if (!ip) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch(
        `http://ip-api.com/json/${ip}?fields=status,message,country,countryCode,region,regionName,city,zip,lat,lon,timezone,isp,org,as,query`
      );

      if (!response.ok) throw new Error("API request failed");
      const data = await response.json();

      if (data.status === "fail") throw new Error(data.message || "Lookup failed");
      
      setResult({
        "🌍 Country": data.country,
        "🏙️ City": data.city,
        "📍 Region": data.regionName,
        "🏢 ISP": data.isp,
        "🌐 IP": data.query,
        "📡 Timezone": data.timezone,
        "🗺️ Coordinates": `${data.lat}, ${data.lon}`
      });
    } catch (err) {
      setError("Failed to resolve IP metadata. Verify your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolPageLayout
      title="IP Metadata Enrichment"
      description="Query global databases for high-fidelity geolocation and ASN data"
      icon={<Globe size={64} />}
      breadcrumb="IP Lookup"
      howItWorks={[
        "Enter a target IPv4 or IPv6 address into the lookup terminal.",
        "The system queries distributed geolocation databases and BGP registries.",
        "Receive real-time data on ISP, ASN hierarchy, and security status."
      ]}
      useCases={[
        "Geofencing and regional traffic analysis",
        "Investigating suspicious network activity",
        "Identifying VPN and Proxy usage in security logs"
      ]}
    >
      <ToolCard>
        <div className="flex flex-col sm:flex-row gap-4 mb-2">
          <input
            type="text"
            placeholder="Enter IP address (e.g. 8.8.8.8)"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all font-mono"
          />
          <button
            onClick={handleLookup}
            disabled={loading}
            className="px-8 py-4 bg-primary text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all disabled:opacity-50 uppercase tracking-widest text-xs"
          >
            {loading ? "EXECUTING..." : "Lookup IP"}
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
            label="IP_ENRICH_REPORT" 
            onReset={() => {setResult(null); setError(null); setIp("");}}
          />
        )}
      </ToolCard>
    </ToolPageLayout>
  );
};

export default IPLookupPage;
