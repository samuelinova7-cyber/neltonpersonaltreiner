import Logo from "./Logo";
import { motion } from "motion/react";

export default function Footer({ id }: { id?: string }) {
  return (
    <footer id={id} className="bg-rich-black py-16 px-6 border-t border-gold-noble/20">
      <div className="container mx-auto flex flex-col items-center">
        <Logo className="w-20 h-20 mb-8" />
        <div className="flex items-center gap-4 mb-16 justify-center">
            <span className="text-4xl font-bold text-gold-noble/50">07</span>
            <h3 className="text-3xl font-bold text-white uppercase">Informações e Localização</h3>
        </div>

        <div className="text-center mb-12">
            <h4 className="text-xl font-bold text-white mb-4">Deixe sua avaliação para irmos mais longe</h4>
            <div className="flex justify-center gap-4">
                <a href="https://www.google.com/maps/dir/-9.7545559,-35.8160375/Iron+Physique,+Galeria+Bethel+-+Av.+Caravelas+-+Praia+do+Franc%C3%AAs,+Mal.+Deodoro+-+AL,+57160-000/@-9.7565861,-35.8647893,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x70151f5959084e7:0xf2a15bd88d250b0f!2m2!1d-35.850546!2d-9.7670208?hl=pt-BR&authuser=3&entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D" className="relative overflow-hidden inline-block border border-gold-noble bg-gold-noble text-rich-black px-6 py-3 rounded-full font-bold hover:bg-gold-hover transition-colors uppercase tracking-widest text-sm">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  />
                  COMO CHEGAR
                </a>
                <a href="https://www.google.com/maps/place/Iron+Physique/@-9.7670208,-35.850546,17z/data=!3m1!4b1!4m6!3m5!1s0x70151f5959084e7:0xf2a15bd88d250b0f!8m2!3d-9.7670208!4d-35.850546!16s%2Fg%2F11sb9q_q1k?entry=ttu" className="relative overflow-hidden inline-block border border-white text-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-black-deep transition-all uppercase tracking-widest text-sm">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  />
                  VER PERFIL
                </a>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
            <div className="text-gray-300 space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6 uppercase">Localização</h3>
            <p>Galeria Bethel - Av. Caravelas - Praia do Francês</p>
            <p>Mal. Deodoro - AL, 57160-000</p>
            <p>Tel: (82) 99344-9339</p>
            <div className="pt-4">
                <h4 className="font-bold text-white uppercase">Horário de funcionamento:</h4>
                <p>Segunda a Sexta: 10:00–18:00</p>
                <p>Sábado: 10:00–14:00</p>
                <p>Domingo: Fechado</p>
            </div>
            </div>
            <div className="h-64 bg-gray-graphite rounded-none overflow-hidden border border-gold-noble/30">
            {/* Google Map */}
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3933.2084792618995!2d-35.84594632420803!3d-9.771239890311746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x708c353986a4221%3A0x6b450702484f937d!2sGaleria%20Bethel!5e0!3m2!1spt-BR!2sbr!4v1722543594098!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
            ></iframe>
            </div>
        </div>
      </div>
    </footer>
  );
}
