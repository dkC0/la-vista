export default function MenuCard({ pizza, large = false }) {
  return (
    <article
      className={`edit-frame flex flex-col sm:flex-row ${
        large ? 'sm:flex-row-reverse ring-1 ring-flush/50' : ''
      }`}
    >
      <div className={`relative ${large ? 'sm:w-1/2' : 'sm:w-1/2'} aspect-square overflow-hidden`}>
        <img
          src={pizza.image}
          alt={`${pizza.name} — pizza neapolitańska La Vista`}
          loading="lazy"
          width="1200"
          height="1200"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 p-6 sm:p-8 flex flex-col gap-3 relative justify-center">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-display ${large ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'} text-ink`}>
            {pizza.name}
          </h3>
          <span className="font-mono text-base sm:text-lg text-terracotta whitespace-nowrap mt-1" aria-label={`Cena: ${pizza.price} złote`}>
            {pizza.price} zł
          </span>
        </div>
        <p className="text-sm sm:text-base text-ink/70 leading-relaxed">{pizza.description}</p>
        <p className="text-xs text-ink/45 mt-auto pt-2">Alergeny: {pizza.allergens}</p>
        {pizza.featured && (
          <span className="label text-flush absolute top-5 right-5 sm:static sm:mt-1">Wybór gości</span>
        )}
      </div>
    </article>
  );
}
