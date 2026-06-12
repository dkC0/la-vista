import { useEffect, useState } from 'react';

/**
 * "La Vista Pizza" wordmark reveal — light, editorial, calm.
 * Fade + scale-in on a warm cream background, with a lingering hold so the
 * mark has time to register before the page settles in underneath.
 * Total ~2.2s desktop / ~1.8s mobile. Skippable on any input.
 * Respects prefers-reduced-motion: shows the full wordmark statically for ~400ms.
 */
const WORD = 'La Vista';
const SUB = 'Pizza';

export default function Loader({ onDone }) {
  const [stage, setStage] = useState(0); // 0: hidden, 1: visible, 2: exit
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 640;

    function finish(exitDelay = 700) {
      setStage(2);
      setHidden(true);
      setTimeout(onDone, exitDelay);
    }

    if (prefersReduced) {
      setStage(1);
      const t = setTimeout(() => finish(250), 400);
      return () => clearTimeout(t);
    }

    const total = isMobile ? 1800 : 2200;
    const t1 = setTimeout(() => setStage(1), total * 0.12);
    const t2 = setTimeout(() => finish(700), total);

    const skip = () => finish(350);
    window.addEventListener('click', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('touchstart', skip, { once: true });
    window.addEventListener('wheel', skip, { once: true });

    return () => {
      [t1, t2].forEach(clearTimeout);
      window.removeEventListener('click', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('touchstart', skip);
      window.removeEventListener('wheel', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-cream flex items-center justify-center transition-all duration-700 ${
        hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
        transform: hidden ? 'scale(1.04)' : 'scale(1)',
        filter: hidden ? 'blur(6px)' : 'blur(0px)',
      }}
    >
      <div className="sr-only" role="status">Ładowanie La Vista Pizza</div>

      <div className="relative flex flex-col items-center" aria-hidden="true">
        <div
          className="font-display font-light tracking-wide text-ink transition-all duration-1000"
          style={{
            fontSize: 'min(11vw, 4.5rem)',
            opacity: stage >= 1 ? 1 : 0,
            transform: stage >= 1 ? 'scale(1)' : 'scale(0.96)',
            transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {WORD} <span className="text-terracotta">{SUB}</span>
        </div>

        <p
          className="whisper text-sm sm:text-base mt-3 transition-opacity duration-700"
          style={{ opacity: stage >= 1 ? 0.85 : 0, transitionDelay: '220ms' }}
        >
          z pieca opalanego drewnem
        </p>

        <div className="mt-5 w-32 sm:w-40 h-px bg-chestnut overflow-hidden rounded-full">
          <div
            className="h-full bg-terracotta"
            style={{
              width: stage >= 1 ? '100%' : '0%',
              transition: `width ${stage >= 1 ? '1500ms' : '0ms'} cubic-bezier(0.16,1,0.3,1)`,
              transitionDelay: '250ms',
            }}
          />
        </div>
      </div>
    </div>
  );
}
