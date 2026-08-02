import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const images = [
  "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785698766/SnapInsta.to_475890402_18489993112050792_1135395794953733903_n_gnxlck.jpg",
  "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785698766/SnapInsta.to_476015051_18489993121050792_3090734368255854473_n_cvutwe.jpg",
  "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785698765/SnapInsta.to_476341285_18489993130050792_8787784655956094195_n_peyveg.jpg"
];

export default function AntesDepois() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-rich-black px-6 border-t border-gold-noble/20">
      <div className="container mx-auto">
        <div className="flex items-center gap-4 mb-8 justify-center">
            <span className="text-4xl font-bold text-gold-noble/50">03</span>
            <h2 className="text-4xl font-bold text-white uppercase">Resultados Reais</h2>
        </div>
        <p className="text-gray-300 text-center mb-16 max-w-2xl mx-auto font-light">
          A verdadeira prova da eficácia da metodologia de alta performance. Veja a evolução física e a conquista de novos patamares de saúde e estética que nossos alunos alcançaram com dedicação e nosso suporte.
        </p>

        <div className="text-center mb-16">
          <a
            href="#footer"
            className="inline-block bg-gold-noble text-black-deep font-bold py-4 px-8 rounded-none text-lg hover:opacity-90 transition-opacity uppercase tracking-widest"
          >
            AGENDAR AVALIAÇÃO
          </a>
        </div>
        
        <div className="relative h-[600px] w-full max-w-4xl mx-auto rounded-none overflow-hidden border border-gold-noble/30">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black-deep/80 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <p className="text-lg font-bold uppercase tracking-widest text-gold-noble">Antes & Depois</p>
            <p className="text-sm font-light">Transformação de nossos alunos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
