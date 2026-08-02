export default function Servicos() {
  const services = [
    { title: "Personal Trainer Presencial", desc: "Atendimento VIP, correção biomecânica." },
    { title: "Consultoria Online", desc: "Treino 100% individualizado via app." },
    { title: "Preparação Avançada", desc: "Estratégia para resultados extremados." },
  ];
  return (
    <section className="py-20 bg-rich-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Modalidades de Acompanhamento</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="p-8 bg-gray-graphite rounded-xl border border-gold-noble/30 hover:border-gold-noble transition-colors">
              <h3 className="text-2xl font-bold text-gold-noble mb-4">{s.title}</h3>
              <p className="text-gray-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
