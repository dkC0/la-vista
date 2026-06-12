import IrisWipe from './IrisWipe';
import { images } from '../lib/images';

const RATING = '4.9';
const REVIEW_COUNT = '200+';

const TESTIMONIALS = [
  {
    quote:
      'Najmniejsza pizzeria, jaką widzieliście — i jedna z najlepszych w Lublinie. Stoisz dosłownie przy piecu i czujesz ciepło ognia, czekając na swoją pizzę.',
    theme: 'Najmniejsza restauracja',
  },
  {
    quote:
      'Właściciel sam podpowiada, co wybrać, i robi to z prawdziwą pasją — czuć, że każda pizza wychodzi z pieca z uwagą, a nie z linii produkcyjnej.',
    theme: 'Obsługa i pasja',
  },
  {
    quote:
      'Różowa Pizza to nie jest gimmick — burakowy sos i stracciatella naprawdę robią różnicę. Zamówiliśmy ją bez wahania po tym, jak zobaczyliśmy ją w sieci.',
    theme: 'Różowa Pizza',
  },
  {
    quote:
      'Ciasto lekkie, brzegi z charakterystycznym przypaleniem, porcje sycące jak na ceny w tej okolicy. Wracamy regularnie po pracy na Alejach.',
    theme: 'Jakość i wartość',
  },
];

export default function Reviews() {
  return (
    <section className="section-pad bg-paper" aria-label="Opinie gości">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid sm:grid-cols-[1.1fr_1fr] gap-10 sm:gap-14 items-center">
        <div>
          <IrisWipe>
            <div className="mb-8 sm:mb-10">
              <div className="flex items-center gap-2 mb-3" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 1.5l2.6 5.4 5.9.9-4.3 4.2 1 5.9L10 15l-5.2 2.9 1-5.9L1.5 7.8l5.9-.9L10 1.5z"
                      fill="var(--terracotta)"
                    />
                  </svg>
                ))}
              </div>
              <p className="font-display text-3xl sm:text-4xl text-ink">
                {RATING} <span className="text-ink/40 text-xl sm:text-2xl">/ 5</span>
              </p>
              <p className="whisper text-lg mt-1">{REVIEW_COUNT} opinii w Google</p>
            </div>
          </IrisWipe>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {TESTIMONIALS.map((t, i) => (
              <IrisWipe key={t.theme} delay={i * 80}>
                <figure className="edit-frame p-5 sm:p-6 h-full flex flex-col gap-3">
                  <span className="label text-terracotta">{t.theme}</span>
                  <blockquote className="text-ink/80 leading-relaxed text-sm sm:text-base">
                    &bdquo;{t.quote}&rdquo;
                  </blockquote>
                </figure>
              </IrisWipe>
            ))}
          </div>

          <IrisWipe>
            <p className="text-xs text-ink/40 mt-6 max-w-xl">
              Powyższe opinie to stylizowane podsumowanie najczęstszych wątków pojawiających się
              w recenzjach Google, nie cytaty przypisane konkretnym osobom.
            </p>
          </IrisWipe>
        </div>

        <IrisWipe delay={100}>
          <div className="edit-frame overflow-hidden">
            <img
              src={images.atmosphere.guests}
              alt="Goście sięgający po kawałki pizzy przy stole — atmosfera La Vista Pizza"
              loading="lazy"
              width="1400"
              height="1750"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </div>
        </IrisWipe>
      </div>
    </section>
  );
}
