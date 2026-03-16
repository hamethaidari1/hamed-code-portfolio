import { motion } from "framer-motion";

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center py-12">
    <div className="relative w-16 h-16">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-full h-full border-4 border-primary/20 border-t-primary rounded-full"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-8 bg-primary/10 rounded-full animate-pulse blur-sm" />
      </div>
    </div>
    <span className="mt-4 text-xs font-mono text-primary/60 uppercase tracking-[0.3em] animate-pulse">Initializing probe...</span>
  </div>
);

export default LoadingSpinner;
