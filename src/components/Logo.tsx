import { motion } from "motion/react";

export default function Logo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <motion.div
      animate={{ 
        rotate: 360,
        scale: [1, 1.05, 1],
      }}
      transition={{ 
        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      }}
      className={`relative ${className}`}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gold-noble/50 blur-xl rounded-full" />
      
      <img
        src="https://res.cloudinary.com/mcmdjnsb/image/upload/v1785700813/WhatsApp_Image_2026-08-02_at_4.56.19_PM_ospee9.jpg"
        alt="Iron Pro Logo"
        className="w-full h-full object-cover rounded-full border-2 border-gold-noble shadow-[0_0_15px_rgba(197,155,39,0.5)]"
      />
    </motion.div>
  );
}
