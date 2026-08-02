import Logo from "./Logo";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-rich-black/80 backdrop-blur-md border-b border-gold-noble/20 px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        <Logo className="w-12 h-12" />
        <nav className="hidden md:flex gap-8 text-white font-bold uppercase tracking-widest text-sm">
          <a href="#sobre" className="hover:text-gold-noble transition-colors">Sobre</a>
          <a href="#proposito" className="hover:text-gold-noble transition-colors">Propósito</a>
          <a href="#resultados" className="hover:text-gold-noble transition-colors">Resultados</a>
          <a href="#faq" className="hover:text-gold-noble transition-colors">FAQ</a>
        </nav>
        <a href="#footer" className="bg-gold-noble text-rich-black font-bold py-2 px-6 rounded-none text-sm hover:bg-gold-hover transition-colors uppercase">
          Contato
        </a>
      </div>
    </header>
  );
}
