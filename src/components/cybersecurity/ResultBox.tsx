import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ResultBoxProps {
  data: any;
  error: string | null;
  label?: string;
  onReset?: () => void;
}

const ResultBox = ({ data, error, label = "Terminal Output", onReset }: ResultBoxProps) => {
  const [typedText, setTypedText] = useState("");
  const content = error ? `[ERROR] ${error}` : JSON.stringify(data, null, 2);

  useEffect(() => {
    if (!content || (!data && !error)) return;
    let i = 0;
    setTypedText("");
    const interval = setInterval(() => {
      setTypedText((prev) => content.slice(0, i + 1));
      i++;
      if (i >= content.length) clearInterval(interval);
    }, 5); 
    return () => clearInterval(interval);
  }, [content, data, error]);

  if (!data && !error) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 bg-black/60 border border-primary/20 rounded-xl overflow-hidden backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{label}</span>
        </div>
        {onReset && (
            <button 
                onClick={onReset}
                className="text-[10px] font-mono text-primary/60 hover:text-primary transition-colors cursor-pointer"
            >
                [RESET_CONSOLE]
            </button>
        )}
      </div>
      <div className="p-6 font-mono text-xs md:text-sm overflow-x-auto whitespace-pre-wrap">
        <code className={error ? "text-red-400" : "text-primary/90"}>
          {typedText}
          <span className="animate-pulse">_</span>
        </code>
      </div>
    </motion.div>
  );
};

export default ResultBox;
