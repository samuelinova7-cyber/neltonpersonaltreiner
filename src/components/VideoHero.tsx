import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function VideoHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://res.cloudinary.com/mcmdjnsb/video/upload/v1785697486/WhatsApp_Video_2026-08-01_at_7.52.32_PM_yynlev.mp4" type="video/mp4" />
      </video>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-rich-black/50" />
      
      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center justify-center text-white space-y-4">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
          className="text-lg font-semibold tracking-widest uppercase"
        >
          Arraste para baixo para mais informações
        </motion.p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={40} className="text-gold-noble" />
        </motion.div>
      </div>
    </section>
  );
}
