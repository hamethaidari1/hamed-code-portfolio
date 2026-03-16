import { motion } from "framer-motion";

interface ToolCardProps {
  children: React.ReactNode;
}

const ToolCard = ({ children }: ToolCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card border border-white/10 rounded-3xl overflow-hidden backdrop-blur-2xl p-8 md:p-12 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
    >
      {children}
    </motion.div>
  );
};

export default ToolCard;
