import { Link } from 'react-router-dom';
import IrisWipe from '../components/IrisWipe';
import OrderPath from '../components/OrderPath';
import BoulevardMap from '../components/BoulevardMap';
import HoursTable from '../components/HoursTable';
import Reviews from '../components/Reviews';
import { ALL_PIZZAS } from '../lib/menuData';
import { images } from '../lib/images';

export default function Home() {
  return (
    <>
      {/* 1 — HERO: dark, full-bleed photo, immediate food + CTAs */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden section-dark">
        <img
          src={images.hero}
          alt="Pizza neapolitańska z ciągnącym się serem, prosto z pieca opalanego drewnem — La Vista Pizza"
          className="photo-backdrop"
          fetchPriority="high"
          width="2000"
          height="2500"
        />
        <div className="photo-overlay" aria-hidden="true" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pb-12 sm:pb-20 w-full">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="max-w-xl">
              <span className="label block mb-3">Pizza neapolitańska z pieca opalanego drewnem</span>
              <h1 className="font-display font-light text-4xl sm:text-6xl md:text-7xl tracking-wide">
                La Vista <span className="text-terracotta">Pizza</span>
              </h1>
              <p className="text-cream/85 text-base sm:text-xl mt-3 max-w-lg leading-relaxed">
                Ciasto odpoczywa 24 godziny, ser topi się w 60 sekund. Aleje Racławickie 22, Lublin —
                zamów na wynos, z dostawą albo wpadnij na żywo.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-8">
                <a
                  href="https://www.pyszne.pl"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[52px] px-8 py-3 rounded-sm bg-terracotta text-cream font-sans font-medium text-base tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04]"
                >
                  Zamów online
                </a>
                <a
                  href="tel:+48573827890"
                  className="inline-flex items-center justify-center min-h-[52px] px-8 py-3 rounded-sm border border-cream/70 text-cream font-sans font-medium text-base tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04] hover:bg-cream/10"
                >
                  Zadzwoń: 573 827 890
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:text-right">
              <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-cream/30 bg-dusk/40 backdrop-blur-sm">
                <div className="text-center">
                  <p className="font-display text-lg sm:text-xl leading-none">4.9</p>
                  <p className="text-flush text-xs leading-none mt-0.5">★★★★★</p>
                </div>
              </div>
              <p className="text-cream/70 text-sm sm:text-right">200+ opinii<br className="hidden sm:block" /> na Google</p>
            </div>
          </div>

          <p className="whisper text-base sm:text-lg mt-8 sm:mt-12">
            Szukaj światła w oknie — to znak, że piec już płonie.
          </p>
        </div>
      </section>

      {/* 2 — THE CONTRAST: light, editorial split, expanded origin story */}
      <section className="section-pad bg-cream" aria-label="Nasza historia">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 gap-10 sm:gap-16 items-center">
          <IrisWipe>
            <div className="flex flex-col gap-4">
              <span className="label text-terracotta">Najmniejsza pizzeria na największej alei</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-tight">
                Mniej miejsca, więcej smaku.
              </h2>
              <p className="text-ink/80 leading-relaxed max-w-md">
                Tam, gdzie do lutego 2025 roku stał kwiaciarski sklepik, teraz świeci piec opalany
                drewnem. La Vista Pizza zajmuje jeden z najmniejszych lokali na Alejach
                Racławickich — głównej arterii Lublina, między kampusami KUL i UMCS, pod kasztanowcami,
                którymi miasto żyje od pokoleń.
              </p>
              <p className="text-ink/80 leading-relaxed max-w-md">
                Nie mamy sali. Nie mamy kelnerów. Mamy ladę, piec rozgrzany do 450°C i ciasto, które
                odpoczywa dwadzieścia cztery godziny, zanim trafi na łopatę. To, czego nam brakuje
                w metrach kwadratowych, odbijamy w smaku — i w tym, jak szybko pizza trafia z pieca
                w Twoje ręce.
              </p>
              <p className="text-ink/80 leading-relaxed max-w-md">
                Ludzie przystają przed oknem, bo światło z pieca wylewa się na chodnik. Niektórzy
                wchodzą z ciekawości. Większość wraca, bo spróbowali Różowej.
              </p>
            </div>
          </IrisWipe>
          <IrisWipe delay={100}>
            <div className="edit-frame overflow-hidden">
              <img
                src={images.atmosphere.guests}
                alt="Goście sięgający po kawałki pizzy prosto z drewnianej deski"
                loading="lazy"
                width="1600"
                height="2000"
                className="w-full h-auto object-cover aspect-[4/5]"
              />
            </div>
          </IrisWipe>
        </div>
      </section>

      {/* 3 — CRAFT FILM-STRIP: light, horizontal scroll-snap gallery */}
      <section className="section-pad bg-paper" aria-label="Jak powstaje nasza pizza">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <IrisWipe>
            <div className="mb-8 sm:mb-10 max-w-2xl">
              <span className="label text-terracotta">Proces</span>
              <h2 className="font-display text-3xl sm:text-4xl text-ink mt-2">
                Ciasto odpoczywa 24 godziny. Piec robi resztę.
              </h2>
              <p className="text-ink/70 mt-2 leading-relaxed">
                Każda pizza zaczyna się dzień wcześniej — mąka, woda, sól, drobinka drożdży i czas.
                Reszta dzieje się w niecałą minutę, w piecu rozgrzanym do temperatury, przy której
                skórka nabiera charakterystycznych, leopardowych przypaleń.
              </p>
            </div>
          </IrisWipe>

          <div className="snap-row sm:gap-6 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4">
            {images.craft.map((shot, i) => (
              <IrisWipe key={shot.src} delay={i * 70} className="!flex-none w-[85%] sm:w-[320px]">
                <figure className="edit-frame">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    width="1000"
                    height="1000"
                    className="w-full h-auto object-cover aspect-square"
                  />
                </figure>
              </IrisWipe>
            ))}
          </div>
          <p className="text-xs text-ink/40 mt-3 sm:hidden">Przesuń, aby zobaczyć więcej &rarr;</p>
        </div>
      </section>

      {/* 4 — RÓŻOWA PIZZA SPOTLIGHT: dark, full-viewport, signature dish */}
      <section className="relative min-h-[90svh] flex items-center overflow-hidden section-dark" aria-label="Różowa Pizza — danie sygnaturowe">
        <img
          src={images.pinkPizza}
          alt="Różowa Pizza — pizza z różowym sosem buraczanym i stracciatellą, w dramatycznym świetle"
          className="photo-backdrop"
          loading="lazy"
          width="2000"
          height="2500"
        />
        <div className="photo-overlay-side" aria-hidden="true" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-lg">
            <IrisWipe>
              <span className="label">Danie sygnaturowe</span>
            </IrisWipe>
            <IrisWipe delay={60}>
              <h2 className="font-display text-4xl sm:text-6xl mt-3">Różowa Pizza</h2>
            </IrisWipe>
            <IrisWipe delay={120}>
              <p className="text-cream/85 leading-relaxed mt-4 text-base sm:text-lg">
                Różowy sos na bazie pomidora i buraka, świeża stracciatella, oliwa bazyliowa
                i odrobina mięty. Zaczęło się jako eksperyment na zaplecze — skończyło się jako
                danie, które rozpoznała cała aleja, gdy zaczęło krążyć po TikToku.
              </p>
            </IrisWipe>
            <IrisWipe delay={160}>
              <p className="whisper text-lg sm:text-xl mt-4">
                To danie, dla którego ludzie nas znaleźli — i wracają.
              </p>
            </IrisWipe>
            <IrisWipe delay={220}>
              <div className="flex flex-wrap items-center gap-4 mt-6 sm:mt-8">
                <span className="font-mono text-2xl sm:text-3xl text-flush">52 zł</span>
                <a
                  href="https://www.pyszne.pl"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[52px] px-8 py-3 rounded-sm bg-flush text-ink font-sans font-medium tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04]"
                >
                  Zamów Różową
                </a>
              </div>
            </IrisWipe>
          </div>
        </div>
      </section>

      {/* 5 — MENU SHOWCASE: light, dense photo-forward grid, all 6 pizzas */}
      <section className="section-pad bg-cream" aria-label="Nasze pizze">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <IrisWipe>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8 sm:mb-12 sm:border-b sm:border-chestnut sm:pb-6">
              <div>
                <span className="label text-terracotta">Karta</span>
                <h2 className="font-display text-3xl sm:text-4xl text-ink mt-2">Nasze pizze</h2>
                <p className="text-ink/70 mt-1 max-w-md">
                  Sześć pizz, które wyjeżdżają z naszego pieca najczęściej. Każda na cieście
                  odpoczywającym 24 godziny, każda gotowa w 60 sekund.
                </p>
              </div>
              <Link
                to="/menu"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-sm bg-terracotta text-cream font-sans font-medium tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04] self-start sm:self-auto"
              >
                Cała karta
              </Link>
            </div>
          </IrisWipe>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {ALL_PIZZAS.map((item, i) => (
              <IrisWipe key={item.id} delay={i * 60}>
                <Link
                  to={`/menu#${item.id}`}
                  className="group edit-frame flex flex-col overflow-hidden h-full"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.name} — pizza neapolitańska La Vista`}
                      loading="lazy"
                      width="1200"
                      height="1200"
                      className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-105"
                    />
                    {item.featured && (
                      <span className="label text-cream bg-terracotta/90 px-3 py-1 rounded-sm absolute top-4 right-4">
                        Wybór gości
                      </span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl text-ink">{item.name}</h3>
                      <p className="text-sm text-ink/70 leading-relaxed mt-1">{item.description}</p>
                    </div>
                    <span className="font-mono text-base sm:text-lg text-terracotta whitespace-nowrap mt-1">
                      {item.price} zł
                    </span>
                  </div>
                </Link>
              </IrisWipe>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — THE BOULEVARD: dark/photo panoramic storytelling */}
      <section className="relative min-h-[70svh] flex items-center overflow-hidden section-dark" aria-label="Aleje Racławickie">
        <img
          src={images.boulevard}
          alt="Panorama miasta o zachodzie słońca — okolice Alej Racławickich w Lublinie"
          className="photo-backdrop"
          loading="lazy"
          width="2000"
          height="1333"
        />
        <div className="photo-overlay" aria-hidden="true" />

        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
          <IrisWipe>
            <span className="label">Aleje Racławickie, Lublin</span>
          </IrisWipe>
          <IrisWipe delay={60}>
            <h2 className="font-display text-3xl sm:text-5xl mt-3">
              Główna aleja miasta, jedna z najmniejszych witryn.
            </h2>
          </IrisWipe>
          <IrisWipe delay={120}>
            <p className="text-cream/80 leading-relaxed mt-5 text-base sm:text-lg max-w-2xl mx-auto">
              Aleje Racławickie to serce akademickiego Lublina — kasztanowce, kampusy KUL
              i UMCS, kawiarnie i nieprzerwany rytm ludzi w drodze na zajęcia, na spotkanie,
              na wieczorny spacer. Wieczorami aleja zwalnia, światła w oknach zapalają się
              jedno po drugim — a nasze, mniejsze niż większość, świeci najdłużej, bo piec
              gasi się ostatni.
            </p>
          </IrisWipe>
          <IrisWipe delay={180}>
            <p className="whisper text-lg sm:text-xl mt-5">
              Po wschodniej stronie alei, między numerami 20 a 24 — szukaj światła w oknie.
            </p>
          </IrisWipe>
        </div>
      </section>

      {/* 7 — REVIEWS: light, redesigned with photo column */}
      <Reviews />

      {/* 8 — ORDER / INVITATION: dark, full-bleed, three ways to order */}
      <section className="relative section-pad overflow-hidden section-dark" aria-label="Zamów — trzy sposoby">
        <img
          src={images.craft[1].src}
          alt="Roztopiony ser ściągany z gorącej pizzy w ciemnym, dramatycznym świetle"
          className="photo-backdrop"
          loading="lazy"
          width="1000"
          height="1000"
        />
        <div className="photo-overlay" aria-hidden="true" />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
          <IrisWipe>
            <div className="text-center mb-8 sm:mb-12 max-w-xl mx-auto">
              <span className="label">Zamów</span>
              <h2 className="font-display text-3xl sm:text-4xl mt-2">Trzy sposoby, żeby zamówić La Vista Pizza</h2>
              <p className="whisper text-lg sm:text-xl mt-3">
                Najbliżej światła jesteś, gdy zamawiasz prosto z pieca.
              </p>
            </div>
          </IrisWipe>
          <div className="grid sm:grid-cols-3 gap-5 sm:gap-6">
            <IrisWipe delay={0}>
              <OrderPath
                icon="phone"
                title="Zadzwoń"
                description="Najszybszy sposób — odbieramy od razu."
                href="tel:+48573827890"
                cta="+48 573 827 890"
                primary
              />
            </IrisWipe>
            <IrisWipe delay={80}>
              <OrderPath
                icon="scooter"
                title="Zamów online"
                description="Dostawa przez Pyszne.pl prosto pod drzwi."
                href="https://www.pyszne.pl"
                cta="Otwórz Pyszne.pl"
              />
            </IrisWipe>
            <IrisWipe delay={160}>
              <OrderPath
                icon="walk"
                title="Przyjdź"
                description="Aleje Racławickie 22 — wpadnij na żywo."
                href="/kontakt"
                cta="Zobacz godziny"
              />
            </IrisWipe>
          </div>
        </div>
      </section>

      {/* 9 — FIND US: light, map + hours + address + photo */}
      <section className="section-pad bg-cream" aria-label="Znajdź nas — lokalizacja i godziny otwarcia">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 gap-8 sm:gap-12 items-start">
          <IrisWipe>
            <div className="flex flex-col gap-4">
              <div className="edit-frame overflow-hidden">
                <img
                  src={images.atmosphere.table}
                  alt="Pizza margherita na stole w restauracji, w tle kieliszek wina"
                  loading="lazy"
                  width="1600"
                  height="1200"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
              <BoulevardMap />
              <h2 className="font-display text-3xl sm:text-4xl text-ink mt-2">Znajdź nas</h2>
              <p className="text-ink/80">Aleje Racławickie 22, 20-043 Lublin</p>
              <p className="whisper text-lg">
                Po wschodniej stronie alei, między numerami 20 a 24.
              </p>
              <a
                href="https://maps.google.com/?q=Aleje+Racławickie+22,+Lublin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-sm border border-terracotta text-terracotta font-sans font-medium text-sm tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04] hover:bg-terracotta/10 self-start"
              >
                Otwórz w Mapach
              </a>
            </div>
          </IrisWipe>
          <IrisWipe delay={100}>
            <HoursTable />
          </IrisWipe>
        </div>
      </section>
    </>
  );
}
