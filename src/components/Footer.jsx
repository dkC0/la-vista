import { Link } from 'react-router-dom';
import HoursTable from './HoursTable';

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-chestnut section-pad !py-12 sm:!py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center gap-6">
        <Link to="/" className="font-display text-xl tracking-wide text-ink">LA VISTA <span className="text-terracotta">PIZZA</span></Link>

        <nav aria-label="Linki w stopce" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <Link to="/menu" className="text-ink/70 hover:text-terracotta transition-colors">Menu</Link>
          <Link to="/o-nas" className="text-ink/70 hover:text-terracotta transition-colors">Historia</Link>
          <Link to="/galeria" className="text-ink/70 hover:text-terracotta transition-colors">Galeria</Link>
          <Link to="/kontakt" className="text-ink/70 hover:text-terracotta transition-colors">Kontakt</Link>
        </nav>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm text-ink/70">
          <a href="tel:+48573827890" className="hover:text-terracotta transition-colors">+48 573 827 890</a>
          <span className="hidden sm:inline">·</span>
          <span>Aleje Racławickie 22, Lublin</span>
          <span className="hidden sm:inline">·</span>
          <span>4.9★ · 200+ opinii w Google</span>
        </div>

        <HoursTable compact />

        <div className="flex gap-6 text-sm">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-ink/70 hover:text-terracotta transition-colors">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-ink/70 hover:text-terracotta transition-colors">Facebook</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="text-ink/70 hover:text-terracotta transition-colors">TikTok</a>
        </div>

        <p className="whisper text-base mt-2">Do zobaczenia w oknie.</p>
        <p className="text-xs text-ink/40">&copy; {new Date().getFullYear()} La Vista Pizza. Wszelkie prawa zastrzeżone.</p>
      </div>
    </footer>
  );
}
