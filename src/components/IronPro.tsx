import { motion } from "motion/react";

export default function IronPro() {
  return (
    <section className="relative py-32 px-6 border-t border-gold-noble/20 overflow-hidden">
      {/* Background with Blur */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/mcmdjnsb/image/upload/v1785700813/WhatsApp_Image_2026-08-02_at_4.56.19_PM_ospee9.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(10px) brightness(0.3)"
        }}
      />

      <div className="container mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center md:text-left"
        >
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="text-4xl font-bold text-gold-noble/50">05</span>
            <h2 className="text-4xl font-bold text-white uppercase">Conheça a Iron Pro</h2>
          </div>
          <p className="text-gray-100 font-light leading-relaxed text-lg">
            A IRON PRO nasce da busca por excelência. Criamos peças que unem tecnologia, conforto e design minimalista para acompanhar sua melhor versão todos os dias. 
            <br/><br/>
            <span className="font-bold text-gold-noble">Mais que roupa. É identidade.</span>
          </p>
          <div className="space-y-2 text-gray-200">
            <p>✔ Performance</p>
            <p>✔ Conforto</p>
            <p>✔ Qualidade premium</p>
            <p>✔ Design exclusivo</p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full rounded-none overflow-hidden border border-gold-noble/30"
        >
          <img
            src="https://res.cloudinary.com/mcmdjnsb/image/upload/v1785700813/WhatsApp_Image_2026-08-02_at_4.55.32_PM_jptacc.jpg"
            alt="Iron Pro Collection"
            className="w-full h-auto object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
