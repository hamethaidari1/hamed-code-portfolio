import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Box, Search, ChevronRight, ChevronDown, FileCode, AppWindow } from "lucide-react";
import Navbar from "../../components/Navbar";

interface PlistNodeProps {
  label: string;
  value: any;
  depth: number;
}

const PlistNode = ({ label, value, depth }: PlistNodeProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const isObject = value !== null && typeof value === 'object';

  return (
    <div style={{ paddingLeft: `${depth * 20}px` }} className="py-1">
      <div 
        className={`flex items-center gap-2 group cursor-pointer ${isObject ? 'text-primary' : 'text-white/80'}`}
        onClick={() => isObject && setIsOpen(!isOpen)}
      >
        {isObject ? (
          isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
        ) : (
          <div className="w-3" />
        )}
        <span className="font-mono text-xs opacity-40">{label}:</span>
        {!isObject && (
          <span className="font-mono text-xs text-white/90">
            {typeof value === 'string' ? `"${value}"` : String(value)}
          </span>
        )}
      </div>
      
      {isObject && isOpen && (
        <div className="border-l border-white/5 ml-1.5 mt-1">
          {Object.entries(value).map(([k, v]) => (
            <PlistNode key={k} label={k} value={v} depth={1} />
          ))}
        </div>
      )}
    </div>
  );
};

const PlistViewerPage = () => {
  const [input, setInput] = useState("");
  const [parsedData, setParsedData] = useState<any>(null);
  const [error, setError] = useState("");

  const parsePlist = () => {
    try {
      if (!input.trim()) return;

      // Simple mock parser for demonstration (handles JSON-like XML or manual input)
      // Real .plist parsing in browser would require an XML parser
      // For this tool, we'll try to parse it as XML and convert to objects
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(input, "text/xml");
      
      const parseNode = (node: Node): any => {
        if (node.nodeName === 'dict') {
          const dict: any = {};
          let currentKey = "";
          for (let i = 0; i < node.childNodes.length; i++) {
            const child = node.childNodes[i];
            if (child.nodeName === 'key') currentKey = child.textContent || "";
            else if (child.nodeName !== '#text') {
              if (currentKey) dict[currentKey] = parseNode(child);
            }
          }
          return dict;
        } else if (node.nodeName === 'array') {
          return Array.from(node.childNodes)
            .filter(n => n.nodeName !== '#text')
            .map(n => parseNode(n));
        } else if (node.nodeName === 'string') return node.textContent;
        else if (node.nodeName === 'integer') return parseInt(node.textContent || "0");
        else if (node.nodeName === 'true') return true;
        else if (node.nodeName === 'false') return false;
        return node.textContent;
      };

      const plistRoot = xmlDoc.getElementsByTagName('plist')[0];
      if (!plistRoot) throw new Error("Invalid Plist: Missing <plist> root tag.");
      
      const rootDict = Array.from(plistRoot.childNodes).find(n => n.nodeName !== '#text');
      if (!rootDict) throw new Error("Invalid Plist: Missing content inside <plist>.");
      
      setParsedData(parseNode(rootDict));
      setError("");
    } catch (e: any) {
      setError(e.message || "Failed to parse Plist XML");
      setParsedData(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#060a16] text-white pt-32 pb-20 px-4">
      <Navbar />
      <div className="max-w-5xl mx-auto">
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
              <AppWindow size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Plist Viewer</h1>
              <p className="text-white/40 text-sm">Parse and traverse Apple Property List (XML) files.</p>
            </div>
          </div>

          <div className="space-y-6">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleIdentifier</key>
    <string>com.example.app</string>
</dict>
</plist>`}
              className="w-full h-48 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white/60 outline-none focus:border-primary/50 transition-all resize-none font-mono text-xs"
            />

            <button
              onClick={parsePlist}
              className="w-full py-4 bg-primary text-black font-bold rounded-2xl hover:bg-[#00d5df] transition-all"
            >
              Parse Plist Content
            </button>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            {parsedData && (
              <div className="bg-black/60 border border-white/10 rounded-2xl p-8 overflow-x-auto min-h-[300px]">
                <div className="flex items-center gap-2 mb-6 text-primary border-b border-primary/20 pb-2">
                  <FileCode size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Root Structure</span>
                </div>
                <PlistNode label="root" value={parsedData} depth={0} />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PlistViewerPage;
