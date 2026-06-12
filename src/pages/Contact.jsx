import { useState } from 'react';
import IrisWipe from '../components/IrisWipe';
import OrderPath from '../components/OrderPath';
import BoulevardMap from '../components/BoulevardMap';
import HoursTable from '../components/HoursTable';
import { images } from '../lib/images';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sent

  function handleSubmit(e) {
    e.preventDefault();
    // Static site: no backend wired — show confirmation, mailto fallback could be added.
    setStatus('sent');
  }

  return (
    <div className="pb-20">
      {/* Photo banner */}
      <section className="relative min-h-[40svh] sm:min-h-[50svh] flex items-end overflow-hidden section-dark">
        <img
          src={images.contact.hero}
          alt="Pizza margherita na stole w restauracji, w tle kieliszek wina"
          className="photo-backdrop"
          fetchPriority="high"
          width="2000"
          height="1333"
        />
        <div className="photo-overlay" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pb-10 sm:pb-14 w-full">
          <h1 className="font-display text-4xl sm:text-5xl">Kontakt</h1>
          <p className="whisper text-lg mt-1">Trzy sposoby, żeby zamówić La Vista Pizza.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col gap-16 sm:gap-24 pt-12 sm:pt-16">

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
              href="https://maps.google.com/?q=Aleje+Racławickie+22,+Lublin"
              cta="Otwórz w Mapach"
            />
          </IrisWipe>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 sm:gap-12 items-start">
          <IrisWipe>
            <BoulevardMap />
          </IrisWipe>
          <IrisWipe delay={100}>
            <div className="flex flex-col gap-4">
              <HoursTable />
              <p className="text-ink/80">Aleje Racławickie 22, 20-043 Lublin</p>
            </div>
          </IrisWipe>
        </div>

        {/* Press / collab inquiry form — minimal, 3 fields */}
        <IrisWipe>
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl text-ink mb-4">Współpraca i prasa</h2>
            {status === 'sent' ? (
              <p className="text-terracotta" role="status">Dziękujemy! Odezwiemy się wkrótce.</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                <div>
                  <label htmlFor="name" className="label block mb-2 text-ink/70">Imię</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full bg-paper border border-chestnut focus:border-terracotta rounded-sm px-4 py-3 text-ink text-base outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label block mb-2 text-ink/70">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full bg-paper border border-chestnut focus:border-terracotta rounded-sm px-4 py-3 text-ink text-base outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="label block mb-2 text-ink/70">Wiadomość</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    className="w-full bg-paper border border-chestnut focus:border-terracotta rounded-sm px-4 py-3 text-ink text-base outline-none transition-colors resize-y"
                  />
                </div>
                <button
                  type="submit"
                  className="self-start inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-sm bg-terracotta text-cream font-sans font-medium tracking-wide transition-transform duration-300 ease-editorial hover:scale-[1.04]"
                >
                  Wyślij
                </button>
              </form>
            )}
          </div>
        </IrisWipe>
      </div>
    </div>
  );
}
