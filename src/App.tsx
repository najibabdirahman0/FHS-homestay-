import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Lang } from './data/homestayData';
import { Preloader } from './components/Preloader';
import { FixedHud } from './components/FixedHud';
import { HeroCurtain } from './components/HeroCurtain';
import { AboutSection } from './components/AboutSection';
import { StatsAndSuites } from './components/StatsAndSuites';
import { ServicesSlider } from './components/ServicesSlider';
import { AnimStageWrapper } from './components/AnimStageWrapper';
import { LocationsAndFooter } from './components/LocationsAndFooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [preloaderReady, setPreloaderReady] = useState(false);
  const [langOverlap, setLangOverlap] = useState(false);
  const [preselectedSuite, setPreselectedSuite] = useState('');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Adaptive HUD contrast switcher matching Fame Estate body.dark behavior
  useEffect(() => {
    const updateHudTheme = () => {
      const midY = window.innerHeight * 0.5;
      const sections = document.querySelectorAll<HTMLElement>('[data-dark-hud]');
      let darkText = false;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          darkText = sec.dataset.darkHud === 'true';
        }
      });

      document.body.classList.toggle('dark', darkText);
    };

    updateHudTheme();
    window.addEventListener('scroll', updateHudTheme, { passive: true });
    window.addEventListener('resize', updateHudTheme);
    return () => {
      window.removeEventListener('scroll', updateHudTheme);
      window.removeEventListener('resize', updateHudTheme);
      document.body.classList.remove('dark');
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleToggleLang = useCallback(() => {
    setLangOverlap(true);
    window.setTimeout(() => {
      setLang((prev) => (prev === 'en' ? 'bm' : 'en'));
    }, 180);
    window.setTimeout(() => {
      setLangOverlap(false);
    }, 420);
  }, []);

  const handleBookSuite = useCallback(
    (suiteName: string) => {
      setPreselectedSuite(suiteName);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="relative bg-black min-h-screen">
      <Preloader lang={lang} onComplete={() => setPreloaderReady(true)} />

      <FixedHud
        lang={lang}
        onToggleLang={handleToggleLang}
        onNavigate={handleNavigate}
        ready={preloaderReady}
      />

      <main className="relative">
        {/* Coupled Hero + About so crimson halves part directly over About */}
        <div className="fhs-hero-about-wrap">
          <HeroCurtain lang={lang} />
          <AboutSection lang={lang} />
        </div>

        <StatsAndSuites lang={lang} onBookSuite={handleBookSuite} />
        <ServicesSlider lang={lang} onBookClick={() => handleNavigate('contact')} />

        {/* Coupled AnimStageWrapper with sticky 3D flipping card traveling across WhyChoose -> Ticker -> Highlights -> TeamSlider -> Contact */}
        <AnimStageWrapper
          lang={lang}
          onBookClick={() => handleNavigate('contact')}
          preselectedSuite={preselectedSuite}
        />

        <LocationsAndFooter lang={lang} />
      </main>

      {/* Subtle Language Switch Overlap Curtain matching #change-lang-overlap */}
      <div
        id="change-lang-overlap"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#000',
          zIndex: 45,
          pointerEvents: 'none',
          opacity: langOverlap ? 1 : 0,
          visibility: langOverlap ? 'visible' : 'hidden',
          transition: 'opacity 0.22s ease, visibility 0.22s ease',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
