import { motion } from "motion/react";

export default function Proposito() {
  return (
    <section className="relative py-32 px-6 border-t border-gold-noble/20 overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover blur-sm brightness-50"
      >
        <source src="https://res.cloudinary.com/mcmdjnsb/video/upload/v1785697486/WhatsApp_Video_2026-08-01_at_7.52.32_PM_yynlev.mp4" type="video/mp4" />
      </video>

      {/* Content */}
      <div className="container mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center md:text-left"
        >
          <div className="flex items-center gap-4 justify-center md:justify-start">
              <span className="text-4xl font-bold text-gold-noble/50">02</span>
              <h2 className="text-4xl font-bold text-white uppercase">Meu Propósito</h2>
          </div>
          <p className="text-gray-100 font-light leading-relaxed text-lg">
            A missão de Nelton Bazilio é transformar a vida dos alunos através do esporte, trazendo disciplina, foco e superação. 
            Cada treino é desenhado para desafiar limites e construir não apenas corpos, mas uma mentalidade de vencedor. 
            O esporte é a ferramenta, mas a transformação pessoal é o verdadeiro objetivo.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="h-[500px] w-full rounded-none overflow-hidden border border-gold-noble/30"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://res.cloudinary.com/mcmdjnsb/video/upload/v1785698590/SnapInsta.to_AQMmld5EuoMAsqvdWE5TTSIgRLK0fOHyJBuJZfthJndEjD1SyXgcQ7lfBh9SgMZM_-Z4nQvo3LNkFFzvby6S3HNLeWODLMJRzrJSEI4_blgcg9.mp4" type="video/mp4" />
          </video>
        </motion.div>
      </div>
    </section>
  );
}
