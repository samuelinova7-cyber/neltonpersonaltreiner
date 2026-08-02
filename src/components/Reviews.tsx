import { motion } from "motion/react";

const reviews = [
  { name: "Patricia Farias", text: "A melhor loja! Passa confiança e produtos de ótima qualidade. 👌🤩" },
  { name: "Emília Melo", text: "Atendimento excelente! A loja é linda demais, a qualidade das roupas são perfeitas. 👏🏽👏🏽👏🏽" },
  { name: "Élica Bastos", text: "Atendimento nota 1000. Sempre nos surpreendem com os looks em alta! 👏👏💯" },
  { name: "iago almeida", text: "Loja excelente! Material excepcional, com toda certeza irei voltar! RECOMENDO!" },
  { name: "Charles Sampaio", text: "Ótima loja, atendimento impecável e roupas confortáveis e elegantes." },
];

export default function Reviews() {
  return (
    <section className="py-20 bg-rich-black overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <div className="flex items-center gap-4 mb-4 justify-center">
            <span className="text-4xl font-bold text-gold-noble/50">04</span>
            <h2 className="text-4xl font-bold text-white uppercase">O Que Dizem Nossos Alunos</h2>
        </div>
        <p className="text-gray-300 text-center max-w-2xl mx-auto font-light">
          Resultados reais não mentem. Veja o impacto que o treino de alta performance teve em suas vidas.
        </p>
      </div>
      
      <div className="relative flex overflow-hidden">
        <motion.div 
          className="flex space-x-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div key={i} className="min-w-[300px] p-8 bg-gray-graphite rounded-none border border-gold-noble/30">
              <h3 className="text-xl font-bold text-white mb-2 uppercase">{review.name}</h3>
              <p className="text-gray-300 text-sm font-light">"{review.text}"</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
