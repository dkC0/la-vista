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
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-editorial ${
        scrolled || open ? 'bg-cream/95 sm:bg-cream/90 sm:backdrop-blur-sm border-b border-chestnut' : 'bg-transparent border-b border-transparent'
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
                  `label relative py-1 transition-colors duration-300 hover:text-terracotta after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:bg-terracotta after:transition-all after:duration-300 after:ease-editorial ${
                    isActive ? 'text-terracotta after:w-full' : 'text-ink/70 after:w-0 hover:after:w-full'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href="tel:+48573827890"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-sm bg-terracotta text-cream font-sans font-medium text-sm transition-all duration-300 ease-editorial hover:scale-[1.04] active:scale-[0.97]"
            >
              Zadzwoń
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden relative inline-flex items-center justify-center w-11 h-11 text-ink"
          aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Zamknij menu' : 'Otwórz menu'}</span>
          <span className="relative w-6 h-4" aria-hidden="true">
            <span
              className="absolute left-0 top-0 w-6 h-[1.5px] bg-current transition-all duration-300 ease-editorial"
              style={{
                transform: open ? 'translateY(7px) rotate(45deg)' : 'translateY(0) rotate(0)',
              }}
            />
            <span
              className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-[1.5px] bg-current transition-all duration-300 ease-editorial"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="absolute left-0 bottom-0 w-6 h-[1.5px] bg-current transition-all duration-300 ease-editorial"
              style={{
                transform: open ? 'translateY(-7px) rotate(-45deg)' : 'translateY(0) rotate(0)',
              }}
            />
          </span>
        </button>
      </nav>

      <div
        className="md:hidden grid overflow-hidden transition-[grid-template-rows] duration-500 ease-editorial"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="bg-cream border-t border-chestnut px-5 py-6 flex flex-col gap-1 transition-all duration-400 ease-editorial"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(-8px)',
              transitionDelay: open ? '120ms' : '0ms',
            }}
          >
            {LINKS.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-lg font-display border-b border-chestnut/60 transition-all duration-400 ease-editorial ${isActive ? 'text-terracotta' : 'text-ink'}`
                }
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateY(0)' : 'translateY(-6px)',
                  transitionDelay: open ? `${160 + i * 50}ms` : '0ms',
                }}
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="tel:+48573827890"
              className="mt-4 inline-flex items-center justify-center min-h-[48px] rounded-sm bg-terracotta text-cream font-sans font-medium text-base transition-all duration-300 ease-editorial active:scale-[0.97]"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(-6px)',
                transitionDelay: open ? `${160 + LINKS.length * 50}ms` : '0ms',
              }}
            >
              Zadzwoń: +48 573 827 890
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
