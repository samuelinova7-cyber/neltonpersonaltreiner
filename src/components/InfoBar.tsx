import { motion } from "motion/react";

export default function InfoBar() {
  const items = [
    "RESULTADOS REAIS",
    "ALTA PERFORMANCE",
    "PROTOCOLOS INDIVIDUALIZADOS",
    "METODOLOGIA PROFISSIONAL",
    "ATENDIMENTO VIP",
    "SUA MELHOR VERSÃO",
  ];

  return (
    <div className="bg-gold-noble py-3 overflow-hidden whitespace-nowrap">
      <motion.div 
        className="flex space-x-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-black-deep font-bold text-lg uppercase tracking-widest">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
