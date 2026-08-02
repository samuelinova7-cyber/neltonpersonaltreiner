import { motion } from "motion/react";

export default function ShineButton({ children, className = "", ...props }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden rounded-full border border-gold-noble bg-transparent px-6 py-2 font-bold text-white uppercase tracking-wider transition-all hover:border-gold-hover hover:shadow-[0_0_15px_rgba(197,155,39,0.5)] ${className}`}
      {...props}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
      {children}
    </motion.button>
  );
}
