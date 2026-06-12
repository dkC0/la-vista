import { Link } from 'react-router-dom';

const ICONS = {
  phone: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M8.5 4.5h3l1.5 4-2 1.8a9 9 0 0 0 6.7 6.7l1.8-2 4 1.5v3a2 2 0 0 1-2 2C12.5 21.5 6.5 15.5 6.5 6.5a2 2 0 0 1 2-2z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  ),
  scooter: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="7" cy="20.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="21" cy="20.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M7 20.5h6l3-8h4M16 12.5h4.5M11 12.5h2.5l1.5-3.5h3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19 9h2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  walk: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="15.5" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M14 9.5l-3 3 1.5 5-2.5 5.5M14 9.5l4 2-1 4 3.5 2.5M11 12.5l5 1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function OrderPath({ icon, title, description, href, cta, primary = false }) {
  const isInternal = href.startsWith('/');
  const className = `mt-2 inline-flex items-center justify-center min-h-[48px] min-w-[48px] px-6 py-3 rounded-sm font-sans font-medium text-sm tracking-wide transition-all duration-300 ease-editorial ${
    primary
      ? 'bg-terracotta text-cream hover:scale-[1.03]'
      : 'border border-terracotta text-terracotta hover:bg-terracotta/10 hover:scale-[1.03]'
  }`;

  return (
    <div className="edit-frame p-6 sm:p-8 flex flex-col items-center text-center gap-3">
      <span className="text-terracotta">{ICONS[icon]}</span>
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="text-sm text-ink/70">{description}</p>
      {isInternal ? (
        <Link to={href} className={className}>{cta}</Link>
      ) : (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className={className}>
          {cta}
        </a>
      )}
    </div>
  );
}
