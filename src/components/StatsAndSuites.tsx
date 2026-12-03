import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY, IMAGES, Lang, SuiteCase } from '../data/homestayData';

gsap.registerPlugin(ScrollTrigger);

interface StatsAndSuitesProps {
  lang: Lang;
  onBookSuite: (suiteName: string) => void;
}

const STAT_BG_IMAGES = [IMAGES.heroLiving, IMAGES.organicPool, IMAGES.klccSkyline];

export function StatsAndSuites({ lang, onBookSuite }: StatsAndSuitesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const plashContainerRef = useRef<HTMLDivElement>(null);
  const statsTopRef = useRef<HTMLDivElement>(null);
  const centerDescWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const casesRunwayRef = useRef<HTMLDivElement>(null);
  const casesTitleSpanRef = useRef<HTMLSpanElement>(null);
  const firstRowRefs = useRef<(HTMLElement | null)[]>([]);
  const secondRowRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeStage, setActiveStage] = useState(0);
  const [selectedCase, setSelectedCase] = useState<SuiteCase | null>(null);
  const t = COPY[lang].stats;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Scroll-driven 3-stage stat morph & overlay fade
      if (plashContainerRef.current) {
        ScrollTrigger.create({
          trigger: plashContainerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.28) setActiveStage(0);
            else if (p < 0.56) setActiveStage(1);
            else setActiveStage(2);

            // Fade out stats & darken overlay in the final 22% (.hide-stats-plash)
            const hideProgress = Math.max(0, Math.min(1, (p - 0.78) / 0.22));
            if (statsTopRef.current) {
              statsTopRef.current.style.opacity = String(1 - hideProgress);
            }
            if (centerDescWrapRef.current) {
              centerDescWrapRef.current.style.opacity = String(1 - hideProgress);
            }
            if (overlayRef.current) {
              overlayRef.current.style.opacity = String(hideProgress);
            }
          },
        });
      }

      // 2. Staggered Cases Grid Entrance (Row 1 + centered "our suites" + Row 2)
      if (casesRunwayRef.current) {
        const casesTl = gsap.timeline({
          scrollTrigger: {
            trigger: casesRunwayRef.current,
            start: 'top 80%',
            end: 'bottom bottom',
            scrub: 1.15,
          },
        });

        casesTl
          .fromTo(
            casesTitleSpanRef.current,
            { yPercent: 110 },
            { yPercent: 0, duration: 0.25, ease: 'power3.out' },
            0
          )
          .fromTo(
            firstRowRefs.current.filter(Boolean),
            { y: '85dvh' },
            {
              y: 0,
              stagger: 0.04,
              duration: 0.45,
              ease: 'power2.out',
            },
            0.05
          )
          .fromTo(
            secondRowRefs.current.filter(Boolean),
            { y: '105dvh' },
            {
              y: 0,
              stagger: 0.04,
              duration: 0.5,
              ease: 'power2.out',
            },
            0.22
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Close modal on Escape / Arrow cycle
  useEffect(() => {
    if (!selectedCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
      if (e.key === 'ArrowRight') {
        const idx = t.cases.findIndex((c) => c.id === selectedCase.id);
        setSelectedCase(t.cases[(idx + 1) % t.cases.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = t.cases.findIndex((c) => c.id === selectedCase.id);
        setSelectedCase(t.cases[(idx - 1 + t.cases.length) % t.cases.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCase, t.cases]);

  const showSecondValues = activeStage >= 1;
  const firstLine = t.cases.slice(0, 4);
  const secondLine = t.cases.slice(4, 8);

  return (
    <section
      ref={sectionRef}
      className="fhs-stats"
      data-dark-hud="false"
    >
      {/* Sticky Viewport */}
      <div className="fhs-stats-sticky">
        {/* Background crossfading images */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          {STAT_BG_IMAGES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={`FHS Homestay Kuala Lumpur view ${idx + 1}`}
              className="inner-img"
              referrerPolicy="no-referrer"
              style={{
                opacity: activeStage === idx ? 1 : 0,
                transform: activeStage === idx ? 'scale(1)' : 'scale(1.12)',
                transition: 'opacity 0.9s ease, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          ))}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.42) 50%, rgba(0,0,0,0.82) 100%)',
            }}
          />
        </div>

        {/* 3-Column Morphing Stats Top Row */}
        <div ref={statsTopRef} className="fhs-stats-top transition-opacity duration-300">
          <div className="fhs-stat-column left">
            <div className="fhs-stat-value d1">
              <div
                className="flex flex-col transition-transform duration-700"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: showSecondValues ? 'translateY(-50%)' : 'translateY(0%)',
                }}
              >
                <span>{t.stage1.leftVal}</span>
                <span>{t.stage2.leftVal}</span>
              </div>
            </div>
            <div className="fhs-stat-details l1">
              <span
                className="block transition-opacity duration-500"
                style={{ opacity: showSecondValues ? 0 : 1 }}
              >
                {t.stage1.leftDesc}
              </span>
              <span
                className="block absolute inset-0 transition-opacity duration-500"
                style={{ opacity: showSecondValues ? 1 : 0 }}
              >
                {t.stage2.leftDesc}
              </span>
            </div>
          </div>

          <div className="fhs-stat-column center">
            <div className="fhs-stat-value d1">
              <div
                className="flex flex-col transition-transform duration-700"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: showSecondValues ? 'translateY(-50%)' : 'translateY(0%)',
                }}
              >
                <span>{t.stage1.centerVal}</span>
                <span>{t.stage2.centerVal}</span>
              </div>
            </div>
            <div className="fhs-stat-details l1">
              <span
                className="block transition-opacity duration-500"
                style={{ opacity: showSecondValues ? 0 : 1 }}
              >
                {t.stage1.centerDesc}
              </span>
              <span
                className="block absolute inset-0 transition-opacity duration-500"
                style={{ opacity: showSecondValues ? 1 : 0 }}
              >
                {t.stage2.centerDesc}
              </span>
            </div>
          </div>

          <div className="fhs-stat-column right">
            <div className="fhs-stat-value d1">
              <div
                className="flex flex-col transition-transform duration-700"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: showSecondValues ? 'translateY(-50%)' : 'translateY(0%)',
                }}
              >
                <span>{t.stage1.rightVal}</span>
                <span>{t.stage2.rightVal}</span>
              </div>
            </div>
            <div className="fhs-stat-details l1">
              <span
                className="block transition-opacity duration-500"
                style={{ opacity: showSecondValues ? 0 : 1 }}
              >
                {t.stage1.rightDesc}
              </span>
              <span
                className="block absolute inset-0 transition-opacity duration-500"
                style={{ opacity: showSecondValues ? 1 : 0 }}
              >
                {t.stage2.rightDesc}
              </span>
            </div>
          </div>
        </div>

        {/* Center Crossfading Narrative across all viewports */}
        <div ref={centerDescWrapRef} className="fhs-center-description-wrap transition-opacity duration-300">
          {t.centerDescriptions.map((desc, idx) => (
            <p
              key={idx}
              className={`l1 text-center transition-all duration-700 ${
                idx === 0 ? 'relative' : 'absolute inset-0'
              }`}
              style={{
                opacity: activeStage === idx ? 1 : 0,
                transform: activeStage === idx ? 'translateY(0)' : 'translateY(12px)',
              }}
            >
              {desc}
            </p>
          ))}
        </div>

        {/* Overlay that darkens right before Cases grid rises */}
        <div ref={overlayRef} className="fhs-cases-overlay" />
      </div>

      {/* Scroll Plashes driving Stats Stages + Hide across all devices */}
      <div ref={plashContainerRef} className="fhs-stats-anim-plash" aria-hidden="true">
        <div className="fhs-scroller-stats-plash" />
        <div className="fhs-scroller-stats-plash" />
        <div className="fhs-scroller-stats-plash" />
        <div className="fhs-hide-stats-plash" />
      </div>

      {/* Unified Cross-Platform Sticky Rising Suites Grid with centered "our suites" title */}
      <div id="suites" ref={casesRunwayRef} className="fhs-cases-wrap-sticky fhs-cases-runway">
        <div className="fhs-cases">
          <p className="fhs-cases-title h1">
            <span ref={casesTitleSpanRef} className="block">
              {t.casesTitle}
            </span>
          </p>

          {firstLine.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => {
                firstRowRefs.current[idx] = el;
              }}
              onClick={() => setSelectedCase(item)}
              className="fhs-case-card first-line group"
            >
              <div className="fhs-case-img-box">
                <img
                  src={item.image}
                  alt={item.name}
                  className="inner-img"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="fhs-case-name l1 text-white">
                <span className="fhs-case-counter l1-t text-white/75">{item.counter}</span>
                <span className="truncate">{item.name}</span>
              </p>
            </article>
          ))}

          {secondLine.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => {
                secondRowRefs.current[idx] = el;
              }}
              onClick={() => setSelectedCase(item)}
              className="fhs-case-card second-line group"
            >
              <div className="fhs-case-img-box">
                <img
                  src={item.image}
                  alt={item.name}
                  className="inner-img"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="fhs-case-name l1 text-white">
                <span className="fhs-case-counter l1-t text-white/75">{item.counter}</span>
                <span className="truncate">{item.name}</span>
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Interactive Suite/Facility Modal (matching Fame Estate .hover-modal) */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 bg-black text-white flex items-center justify-center overflow-hidden"
          onClick={() => setSelectedCase(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCase.name}
        >
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <img
              src={selectedCase.image}
              alt={selectedCase.name}
              className="inner-img scale-105"
              referrerPolicy="no-referrer"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.68) 100%)',
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setSelectedCase(null)}
            aria-label="Close suite preview"
            className="fhs-pill-btn l1 fixed top-6 right-6 z-20"
            style={
              {
                '--text-color': '#ffffff',
                '--hover-text-color': '#000000',
                '--hover-bg-color': '#ffffff',
              } as React.CSSProperties
            }
          >
            <span className="wrap-text hover">close [ esc ]</span>
            <span className="wrap-text hidden">close [ esc ]</span>
            <span className="btn-hover-bg" />
          </button>

          <p
            className="d1 text-center pointer-events-none select-none opacity-40 px-4"
            style={{ mixBlendMode: 'soft-light' }}
          >
            {selectedCase.name}
          </p>

          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex flex-col lg:flex-row items-center gap-6">
              <div
                className="relative flex items-center justify-center border border-white/80 cursor-pointer"
                style={{ width: '17rem', height: '17rem' }}
                onClick={() => {
                  const idx = t.cases.findIndex((c) => c.id === selectedCase.id);
                  setSelectedCase(t.cases[(idx + 1) % t.cases.length]);
                }}
                title="Click to inspect next suite"
              >
                <span className="text-white text-2xl font-light select-none">+</span>
                <p className="h1 text-center absolute inset-x-2 text-white pointer-events-none">
                  {selectedCase.name}
                </p>
              </div>

              <div className="flex flex-col justify-between max-w-xs text-left gap-4">
                <div>
                  <p className="l1-t text-white/80 mb-2">
                    {selectedCase.counter} · {selectedCase.spec}
                  </p>
                  <p className="l1 text-white leading-relaxed">{selectedCase.description}</p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedCase.name;
                      setSelectedCase(null);
                      onBookSuite(name);
                    }}
                    className="fhs-pill-btn l1"
                    style={
                      {
                        '--text-color': '#ffffff',
                        '--hover-text-color': '#000000',
                        '--hover-bg-color': '#ffffff',
                      } as React.CSSProperties
                    }
                  >
                    <span className="wrap-text hover">inquire {selectedCase.counter}</span>
                    <span className="wrap-text hidden">inquire {selectedCase.counter}</span>
                    <span className="btn-hover-bg" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const idx = t.cases.findIndex((c) => c.id === selectedCase.id);
                      setSelectedCase(t.cases[(idx + 1) % t.cases.length]);
                    }}
                    className="fhs-circle-btn"
                    style={
                      {
                        '--self-text-color': '#ffffff',
                        '--self-hover-text-color': '#000000',
                        '--self-hover-bg-color': '#ffffff',
                      } as React.CSSProperties
                    }
                    aria-label="Next suite"
                  >
                    <span className="wrap-icon hover">→</span>
                    <span className="wrap-icon hidden">→</span>
                    <span className="btn-hover-bg" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
