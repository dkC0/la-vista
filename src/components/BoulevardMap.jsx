export default function BoulevardMap() {
  return (
    <div className="edit-frame relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
      <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label="Mapa okolicy Aleje Racławickie 22, Lublin — pinezka oznacza lokalizację La Vista Pizza">
        <rect width="800" height="600" fill="#F7F2EA" />
        {/* streets */}
        <rect x="0" y="280" width="800" height="40" fill="#E4D6C3" />
        <rect x="380" y="0" width="40" height="600" fill="#E4D6C3" />
        {/* blocks */}
        <g fill="#EFE5D6">
          <rect x="40" y="60" width="280" height="180" rx="4" />
          <rect x="460" y="60" width="300" height="180" rx="4" />
          <rect x="40" y="360" width="280" height="190" rx="4" />
          <rect x="460" y="360" width="300" height="190" rx="4" />
        </g>
        {/* trees */}
        <g fill="#A8B08A" opacity="0.7">
          <circle cx="120" cy="295" r="14" />
          <circle cx="220" cy="295" r="14" />
          <circle cx="560" cy="295" r="14" />
          <circle cx="660" cy="295" r="14" />
        </g>
      </svg>
      <div className="absolute" style={{ left: '50%', top: '47%', transform: 'translate(-50%, -100%)' }}>
        <span className="block w-4 h-4 rounded-full bg-terracotta ring-4 ring-terracotta/25" aria-hidden="true" />
      </div>
    </div>
  );
}
