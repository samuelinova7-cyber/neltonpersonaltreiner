import { motion } from "motion/react";
import Logo from "./Logo";

export default function Header() {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 overflow-hidden bg-gold-noble text-rich-black font-bold text-xs py-1.5 uppercase whitespace-nowrap">
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="inline-block"
        >
          Coleção Genesis disponível • Frete grátis para todo Brasil • Alta performance e Tecnologia • Mais que roupa, é identidade • Iron Pro
        </motion.div>
      </div>
      <header className="fixed top-7 left-0 right-0 z-50 bg-rich-black/80 backdrop-blur-md border-b border-gold-noble/20 px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <Logo className="w-12 h-12" />
          <nav className="hidden md:flex gap-8 text-white font-bold uppercase tracking-widest text-sm">
            <a href="#sobre" className="hover:text-gold-noble transition-colors">Sobre</a>
            <a href="#proposito" className="hover:text-gold-noble transition-colors">Propósito</a>
            <a href="#resultados" className="hover:text-gold-noble transition-colors">Resultados</a>
            <a href="#ironpro" className="hover:text-gold-noble transition-colors">Coleção</a>
            <a href="#faq" className="hover:text-gold-noble transition-colors">FAQ</a>
          </nav>
          <a href="#footer" className="relative overflow-hidden rounded-full border border-gold-noble bg-gold-noble text-rich-black font-bold py-2 px-6 text-sm hover:bg-gold-hover transition-colors uppercase tracking-widest flex items-center justify-center">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
            Contato
          </a>
        </div>
      </header>
    </>
  );
}
