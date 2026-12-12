import { Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = ({ light = false }: { light?: boolean }) => {
  if (light) return (
    <footer className="border-t border-border bg-card px-6 py-10 text-foreground">
      <div className="container flex flex-col items-center gap-4 text-center">
        <Link to="/" className="font-serif text-xl font-semibold text-primary no-underline">DIEGO ALLAS</Link>
        <a href="https://wa.me/5562999688700?text=Ol%C3%A1%20Diego!" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-guia-green no-underline hover:underline">
          <MessageCircle className="h-4 w-4" /> WhatsApp: (62) 99968-8700
        </a>
        <a href="mailto:anfitriaonexialista@gmail.com" className="inline-flex flex-wrap justify-center items-center gap-2 text-sm text-muted-foreground no-underline hover:text-primary break-all">
          <Mail className="h-4 w-4" /> anfitriaonexialista@gmail.com
        </a>
        <Link to="/" className="text-sm text-primary hover:underline">Conheça Diego Allas</Link>
        <p className="text-xs text-muted-foreground">Goiânia-GO · Atendimento presencial, híbrido ou remoto · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
  return (
    <footer style={{ background: '#0a0e14' }} className="pt-8 pb-10 px-4 md:px-6 border-t border-yellow-600/10">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">
        <div className="flex flex-col items-center leading-none">
          <span className="font-serif font-semibold text-lg tracking-[0.22em] bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            DIEGO ALLAS
          </span>
          <span className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/30">Diego Allas</span>
        </div>

        <a
          href="https://wa.me/5562999688700?text=Ol%C3%A1%20Diego!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-green-400/90 hover:text-green-300 text-sm no-underline"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp: (62) 99968-8700
        </a>

        <a href="mailto:anfitriaonexialista@gmail.com" className="inline-flex items-center gap-2 text-white/45 hover:text-white text-sm no-underline">
          <Mail className="w-4 h-4" /> anfitriaonexialista@gmail.com
        </a>

        <div className="flex flex-wrap justify-center gap-4 text-xs text-white/35">
          <Link to="/diagnostico" className="text-inherit hover:text-white">Diagnóstico</Link>
        </div>

        <p className="text-center text-xs text-white/30 leading-relaxed">
          Goiânia-GO · Atendimento presencial, híbrido ou remoto<br />
          Chapada do Araripe, PE → Goiânia, GO · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
