import { useEffect, useState } from 'react';
import { COPY, Lang } from '../data/homestayData';

interface PreloaderProps {
  lang: Lang;
  onComplete: () => void;
}

export function FhsWordmark({ color = 'white' }: { color?: string }) {
  return (
    <svg
      width="176"
      height="42"
      viewBox="0 0 176 42"
      fill="none"
      className="inner-svg"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="FHS Homestay"
    >
      {/* Floating accent dot above center */}
      <circle cx="88" cy="3.5" r="2.25" fill={color} />
      {/* F */}
      <path
        d="M28 19H53V22.4H33.5V28.5H48V31.8H33.5V41H28V19Z"
        fill={color}
      />
      {/* H */}
      <path
        d="M73 19H78.6V28.2H97.4V19H103V41H97.4V31.6H78.6V41H73V19Z"
        fill={color}
      />
      {/* S */}
      <path
        d="M123.5 34.4C125.2 36.4 128.4 37.7 132.4 37.7C136.5 37.7 139.2 36.2 139.2 34.1C139.2 32.1 137.3 31.3 132.1 30.7L129.4 30.4C123.6 29.7 120.7 27.6 120.7 24C120.7 20.1 124.9 18.2 131.5 18.2C137 18.2 141.3 19.8 143.6 22.3L139.8 24.7C138 22.7 135 21.5 131.4 21.5C127.7 21.5 126.1 22.6 126.1 24.1C126.1 25.8 128 26.6 132.6 27.1L135.4 27.4C141.8 28.1 144.8 30.2 144.8 34C144.8 38.4 140.1 41.3 132.4 41.3C126.2 41.3 121.6 39.4 119.5 36.6L123.5 34.4Z"
        fill={color}
      />
    </svg>
  );
}

export function Preloader({ lang, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>('loading');
  const t = COPY[lang].preloader;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setPhase('done');
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase('exiting');
        window.setTimeout(() => {
          setPhase('done');
          onComplete();
        }, 520);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className="fhs-preloader"
      style={{
        opacity: phase === 'exiting' ? 0 : 1,
        transform: phase === 'exiting' ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.55s cubic-bezier(0.83, 0, 0.17, 1), opacity 0.4s ease',
      }}
      onClick={() => {
        setPhase('done');
        onComplete();
      }}
      role="status"
      aria-label="Loading FHS Homestay"
    >
      <div className="fhs-preloader-bg" />

      <div className="fhs-loading-area">
        <p className="fhs-loading-anim l2">
          <span>
            {progress} {t.percent}
          </span>
          <span>{t.loadedExperience}</span>
        </p>
      </div>

      {/* Left/Right preloader teaser phrases matching Fame Estate */}
      <div
        className="hidden md:block fixed left-2 top-1/2 -translate-y-1/2 l1 text-white"
        style={{
          opacity: phase === 'exiting' ? 0 : 1,
          transition: 'opacity 0.25s ease',
        }}
      >
        {t.leftLead}
      </div>
      <div
        className="hidden md:block fixed right-2 top-1/2 -translate-y-1/2 l1 text-white"
        style={{
          opacity: phase === 'exiting' ? 0 : 1,
          transition: 'opacity 0.25s ease',
        }}
      >
        {t.rightLead}
      </div>

      <div className="flex items-center justify-center w-full px-2">
        <div className="fhs-preloader-logo">
          <FhsWordmark color="white" />
        </div>
      </div>
    </div>
  );
}
