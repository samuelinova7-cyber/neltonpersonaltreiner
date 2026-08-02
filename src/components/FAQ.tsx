import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqData = [
  { q: "Qual o foco principal do treinamento?", a: "Foco total em alta performance, maximizando resultados em força, estética e condicionamento físico." },
  { q: "Preciso ser avançado para começar?", a: "Não, adaptamos a metodologia para todos os níveis, do iniciante ao atleta experiente." },
  { q: "Como funciona o suporte?", a: "Oferecemos acompanhamento próximo, ajuste de treinos e suporte via canais diretos para garantir que você não pare." },
  { q: "Quanto tempo de treino por dia?", a: "Estruturamos treinos eficientes de 45 a 90 minutos, dependendo da sua meta e disponibilidade." },
  { q: "Posso treinar em qualquer academia?", a: "Sim, nossos treinos são adaptáveis ao equipamento que você tiver disponível." },
  { q: "Como monitoramos os resultados?", a: "Através de avaliações periódicas, fotos de acompanhamento e monitoramento de performance." },
  { q: "O acompanhamento é personalizado?", a: "Sim, cada plano é desenhado especificamente para o seu biotipo e objetivo." },
  { q: "Qual a importância da dieta?", a: "A dieta é o combustível. Sem uma nutrição adequada, os resultados são limitados, por isso orientamos a base nutricional." },
  { q: "Como agendar uma avaliação?", a: "Diretamente através dos botões de contato deste site ou via nosso canal oficial de atendimento." },
  { q: "Como a Iron Pro se diferencia?", a: "Pela nossa união de tecnologia, método exclusivo e compromisso com a transformação real do aluno." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 px-6 bg-rich-black border-t border-gold-noble/20">
      <div className="container mx-auto max-w-3xl">
        <div className="flex items-center gap-4 mb-16 justify-center">
            <span className="text-4xl font-bold text-gold-noble/50">06</span>
            <h2 className="text-4xl font-bold text-white uppercase">Dúvidas Frequentes</h2>
        </div>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border border-border-dark rounded-sm overflow-hidden">
              <button
                className="w-full relative overflow-hidden text-left p-6 text-white font-bold uppercase hover:bg-graphite transition-colors flex justify-between items-center rounded-sm border border-gold-noble/20"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                />
                {item.q}
                <span className="text-gold-noble">{openIndex === index ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-gray-300 font-light"
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
