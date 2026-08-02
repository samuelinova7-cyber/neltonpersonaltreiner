import { motion } from "motion/react";

const planos = {
  consultoria: [
    { plano: "Mensal", duracao: "1 Mês", valor: "R$ 150,00" },
    { plano: "Bimestral", duracao: "2 Meses", valor: "R$ 250,00" },
    { plano: "Trimestral", duracao: "3 Meses", valor: "R$ 300,00" },
  ],
  semiPresencial: [
    { plano: "Mensal", valor: "R$ 200,00", desc: "Avaliação + Protocolo" },
  ],
  personal: [
    { freq: "2x por semana", valor: "R$ 560,00" },
    { freq: "3x por semana", valor: "R$ 840,00" },
    { freq: "4x por semana", valor: "R$ 1.120,00" },
    { freq: "5x por semana", valor: "R$ 1.400,00" },
  ],
  personalDupla: [
    { freq: "2x por semana", valor: "R$ 800,00" },
    { freq: "3x por semana", valor: "R$ 1.200,00" },
    { freq: "4x por semana", valor: "R$ 1.600,00" },
  ],
};

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <motion.div 
    whileHover={{ y: -5, boxShadow: "0 0 20px rgba(255, 199, 0, 0.4)" }}
    className="bg-gray-graphite p-6 rounded-2xl border border-gold-noble/30 hover:border-gold-noble transition-all duration-300"
  >
    <h3 className="text-2xl font-bold text-white mb-6 text-center border-b border-gold-noble/20 pb-4">{title}</h3>
    {children}
    <motion.a
      whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(255, 199, 0, 0.5)" }}
      href="https://wa.me/5582988192772"
      className="mt-8 block text-center bg-gold-noble text-black-deep font-bold py-3 px-6 rounded-md hover:bg-gold-noble/90 transition-all"
    >
      QUERO ESSE PLANO
    </motion.a>
  </motion.div>
);

export default function Sobre() {
  return (
    <section className="py-20 bg-rich-black px-6 border-t border-gold-noble/20">
      <div className="container mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-4xl font-bold text-gold-noble/50">01</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white uppercase">
            Escolha o Plano Ideal
          </h2>
        </div>
        
        <p className="text-gray-300 mb-16 max-w-2xl font-light">
          Nossos planos são desenhados cientificamente para maximizar seu tempo e garantir que cada treino seja um passo em direção à sua melhor versão.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card title="Consultoria On-line">
            <div className="space-y-4">
              {planos.consultoria.map((p, i) => (
                <div key={i} className="flex justify-between text-gray-300">
                  <span className="uppercase">{p.plano} ({p.duracao})</span>
                  <span className="font-bold text-gold-noble">{p.valor}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Semi-Presencial">
            {planos.semiPresencial.map((p, i) => (
              <div key={i} className="text-center space-y-2">
                <p className="text-gray-300">{p.desc}</p>
                <p className="text-3xl font-bold text-gold-noble">{p.valor}</p>
              </div>
            ))}
          </Card>

          <Card title="Personal Individual">
            <div className="space-y-4">
              {planos.personal.map((p, i) => (
                <div key={i} className="flex justify-between text-gray-300">
                  <span className="uppercase">{p.freq}</span>
                  <span className="font-bold text-gold-noble">{p.valor}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Personal (Dupla)">
            <div className="space-y-4">
              {planos.personalDupla.map((p, i) => (
                <div key={i} className="flex justify-between text-gray-300">
                  <span className="uppercase">{p.freq}</span>
                  <span className="font-bold text-gold-noble">{p.valor}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
