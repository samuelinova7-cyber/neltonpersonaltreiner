import { motion } from "motion/react";

export default function Hero() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-start text-white px-6 bg-cover bg-center"
      style={{ backgroundImage: 'url("https://res.cloudinary.com/mcmdjnsb/image/upload/v1785633981/WhatsApp_Image_2026-08-01_at_10.08.10_PM_hmgbep.jpg")' }}
    >
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-rich-black/70"></div>

      <div className="relative container mx-auto text-left flex flex-col items-start space-y-6">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 max-w-3xl"
        >
          <span className="inline-block px-4 py-1 text-sm border border-gold-noble text-gold-noble uppercase tracking-widest font-bold rounded-none">
            TREINAMENTO DE ELITE
          </span>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight uppercase">
            CONQUISTE O <span className="text-gold-noble">SHAPE DOS SEUS SONHOS</span> COM ALTA PERFORMANCE.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
            Protocolos individualizados desenvolvidos por atleta de fisiculturismo. Resultados reais, estética refinada e performance biomecânica.
          </p>
          
          <div className="pt-4">
            <a 
              href="#footer"
              className="relative overflow-hidden inline-block border border-gold-noble bg-gold-noble text-rich-black font-bold py-4 px-8 rounded-full text-lg hover:bg-gold-hover transition-colors uppercase tracking-widest"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
              QUERO COMEÇAR MINHA TRANSFORMAÇÃO
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
