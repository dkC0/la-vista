import { useState } from 'react';
import IrisWipe from '../components/IrisWipe';
import MenuCard from '../components/MenuCard';
import { MENU_CATEGORIES, ALL_PIZZAS } from '../lib/menuData';
import { images } from '../lib/images';

const TABS = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'klasyczne', label: 'Klasyczne' },
  { id: 'specjalnosci', label: 'Specjalności' },
  { id: 'rozowa', label: 'Różowa' },
];

export default function Menu() {
  const [tab, setTab] = useState('all');
  const featured = ALL_PIZZAS.find((p) => p.id === 'rozowa');

  let visible;
  if (tab === 'all') visible = MENU_CATEGORIES;
  else if (tab === 'rozowa') visible = [];
  else visible = MENU_CATEGORIES.filter((c) => c.id === tab);

  return (
    <div>
      {/* Photo banner */}
      <section className="relative min-h-[40svh] sm:min-h-[50svh] flex items-end overflow-hidden section-dark">
        <img
          src={images.about.hero}
          alt="Pizza margherita z brzegiem leoparda, prosto z pieca opalanego drewnem"
          className="photo-backdrop"
          fetchPriority="high"
          width="2000"
          height="1333"
        />
        <div className="photo-overlay" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pb-10 sm:pb-14 w-full">
          <h1 className="font-display text-4xl sm:text-5xl">Menu</h1>
          <p className="whisper text-lg mt-1">Przez okno, z bliska.</p>
        </div>
      </section>

      <div className="section-pad pt-12 sm:pt-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">

        {/* Tabs */}
        <IrisWipe delay={60}>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 sm:mb-14" role="tablist" aria-label="Kategorie menu">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`whisper text-lg pb-1 border-b-2 transition-colors duration-300 min-h-[44px] ${
                  tab === t.id ? 'text-terracotta border-terracotta' : 'text-ink/60 border-transparent hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </IrisWipe>

        {/* Featured Różowa hero card */}
        {(tab === 'all' || tab === 'rozowa') && featured && (
          <IrisWipe>
            <div id="rozowa" className="mb-10 sm:mb-14 scroll-mt-24">
              <span className="label text-terracotta block mb-3">Danie sygnaturowe</span>
              <MenuCard pizza={featured} large />
            </div>
          </IrisWipe>
        )}

        {visible.map((cat) => (
          <div key={cat.id} className="mb-10 sm:mb-14">
            <IrisWipe>
              <h2 className="whisper text-xl text-terracotta mb-4">{cat.label}</h2>
            </IrisWipe>
            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
              {cat.items
                .filter((item) => item.id !== 'rozowa')
                .map((item, i) => (
                  <IrisWipe key={item.id} delay={i * 80}>
                    <MenuCard pizza={item} />
                  </IrisWipe>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sticky order bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-cream/95 border-t border-chestnut sm:hidden">
        <a
          href="tel:+48573827890"
          className="flex items-center justify-center min-h-[56px] font-sans font-medium text-cream bg-terracotta"
        >
          Zadzwoń: +48 573 827 890
        </a>
      </div>
      <div className="hidden sm:block fixed bottom-8 right-8 z-40">
        <a
          href="tel:+48573827890"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-sm bg-terracotta text-cream font-sans font-medium tracking-wide shadow-lg transition-transform duration-300 hover:scale-[1.04]"
        >
          Zamów
        </a>
      </div>
      <div className="h-16 sm:hidden" aria-hidden="true" />
      </div>
    </div>
  );
}
