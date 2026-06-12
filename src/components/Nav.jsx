import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/o-nas', label: 'Historia' },
  { to: '/galeria', label: 'Galeria' },
  { to: '/kontakt', label: 'Kontakt' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-cream/95 sm:bg-cream/90 sm:backdrop-blur-sm border-b border-chestnut' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between" aria-label="Główna nawigacja">
        <Link to="/" className="font-display text-lg sm:text-xl tracking-wide text-ink" aria-label="La Vista Pizza — strona główna">
          LA VISTA <span className="text-terracotta">PIZZA</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `label transition-colors duration-300 hover:text-terracotta ${isActive ? 'text-terracotta' : 'text-ink/70'}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href="tel:+48573827890"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-sm bg-terracotta text-cream font-sans font-medium text-sm transition-transform duration-300 ease-editorial hover:scale-[1.04]"
            >
              Zadzwoń
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink"
          aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Zamknij menu' : 'Otwórz menu'}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream border-t border-chestnut px-5 py-6 flex flex-col gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-3 text-lg font-display border-b border-chestnut/60 ${isActive ? 'text-terracotta' : 'text-ink'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="tel:+48573827890"
            className="mt-4 inline-flex items-center justify-center min-h-[48px] rounded-sm bg-terracotta text-cream font-sans font-medium text-base"
          >
            Zadzwoń: +48 573 827 890
          </a>
        </div>
      )}
    </header>
  );
}
