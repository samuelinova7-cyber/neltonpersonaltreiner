import { motion } from "motion/react";

const products = [
  { name: "Essential Tee", cat: "Camiseta Dry Fit Premium", old: "169,90", price: "129,90", features: ["Tecido tecnológico", "Secagem rápida", "Proteção UV50+"] },
  { name: "Tank Elite", cat: "Regata Performance", old: "129,90", price: "99,90", features: ["Corte atlético", "Máxima liberdade", "Leve e respirável"] },
  { name: "Motion Shorts", cat: "Shorts Performance", old: "189,90", price: "139,90", features: ["Tecido premium c/ elastano", "Bolsos funcionais", "Cós reforçado"] },
  { name: "Oversized Tee", cat: "Camiseta Oversized", old: "159,90", price: "119,90", features: ["Modelagem moderna", "Caimento premium", "Ideal p/ lifestyle"] },
];

export default function IronPro() {
  return (
    <section className="relative py-32 px-6 border-t border-gold-noble/20 overflow-hidden bg-rich-black">
      {/* Background with Blur */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/mcmdjnsb/image/upload/v1785700813/WhatsApp_Image_2026-08-02_at_4.56.19_PM_ospee9.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(15px) brightness(0.2)"
        }}
      />

      <div className="container mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center gap-4 justify-center mb-4">
            <span className="text-4xl font-bold text-gold-noble/50">05</span>
            <h2 className="text-4xl font-bold text-white uppercase tracking-widest">Conheça a Iron Pro</h2>
          </div>
          <p className="text-gray-300 font-light max-w-2xl mx-auto text-lg mb-12">
            "Mais que roupa. É identidade. Criamos peças que unem tecnologia, conforto e design minimalista para acompanhar sua melhor versão."
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20 items-center">
            <div className="border border-gold-noble/30 shadow-2xl overflow-hidden bg-rich-black group flex flex-col justify-between">
              <div className="w-full bg-rich-black flex items-center justify-center p-2">
                <img
                  src="https://res.cloudinary.com/ddfacd0wf/image/upload/v1788705820/WhatsApp_Image_2026-09-06_at_11.39.34_AM_u4dn1q.jpg"
                  alt="Iron Pro Collection"
                  className="w-full h-auto max-h-[600px] object-contain group-hover:scale-102 transition-transform duration-500"
                />
              </div>
              <div className="p-4 bg-rich-black/95 text-left border-t border-gold-noble/20">
                <span className="text-xs text-gold-noble font-bold uppercase tracking-widest">Coleção Genesis</span>
                <h4 className="text-white text-lg font-bold">Essential Tee & Linha Performance</h4>
              </div>
            </div>

            <div className="border border-gold-noble/30 shadow-2xl overflow-hidden bg-rich-black group flex flex-col justify-between">
              <div className="w-full bg-rich-black flex items-center justify-center p-2">
                <img
                  src="https://res.cloudinary.com/ddfacd0wf/image/upload/v1788705859/WhatsApp_Image_2026-09-06_at_11.37.11_AM_yfd367.jpg"
                  alt="Iron Pro Motion Shorts"
                  className="w-full h-auto max-h-[600px] object-contain group-hover:scale-102 transition-transform duration-500"
                />
              </div>
              <div className="p-4 bg-rich-black/95 text-left border-t border-gold-noble/20">
                <span className="text-xs text-gold-noble font-bold uppercase tracking-widest">Motion Shorts</span>
                <h4 className="text-white text-lg font-bold">Shorts Performance com Elastano</h4>
              </div>
            </div>
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-graphite p-6 border border-border-dark hover:border-gold-noble/50 transition-colors"
            >
              <h3 className="text-xl font-bold text-white uppercase mb-1">{p.name}</h3>
              <p className="text-sm text-gold-noble mb-4 uppercase tracking-wider">{p.cat}</p>
              <ul className="text-xs text-gray-400 mb-6 space-y-1">
                {p.features.map((f, fi) => <li key={fi}>• {f}</li>)}
              </ul>
              <div className="flex items-end justify-between">
                <span className="text-sm text-gray-500 line-through">R$ {p.old}</span>
                <span className="text-2xl font-bold text-white">R$ {p.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center border-t border-border-dark pt-12">
            <div>
                <h4 className="text-gold-noble font-bold uppercase mb-4 tracking-widest">Performance</h4>
                <p className="text-gray-400 text-sm">Roupas pensadas para acompanhar atividades físicas de alta intensidade.</p>
            </div>
            <div>
                <h4 className="text-gold-noble font-bold uppercase mb-4 tracking-widest">Qualidade Premium</h4>
                <p className="text-gray-400 text-sm">Materiais e acabamentos posicionados acima do básico, garantindo durabilidade.</p>
            </div>
            <div>
                <h4 className="text-gold-noble font-bold uppercase mb-4 tracking-widest">Design Exclusivo</h4>
                <p className="text-gray-400 text-sm">Visual minimalista, esportivo e contemporâneo para treinar e viver.</p>
            </div>
        </div>
      </div>
    </section>
  );
}
