import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY, IMAGES, Lang } from '../data/homestayData';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  lang: Lang;
}

const SLIDES = [
  {
    src: IMAGES.heroLiving,
    alt: 'Open-plan living room at FHS Homestay with KL skyline view',
  },
  {
    src: IMAGES.cloudLounge,
    alt: 'Lady enjoying Kuala Lumpur sunset skyline from Cloud Podium terrace',
  },
  {
    src: IMAGES.masterSuite,
    alt: 'Master bedroom suite with crisp white linens at Arte Plus',
  },
  {
    src: IMAGES.organicPool,
    alt: 'Organic outdoor swimming pool and Swedish garden at Arte Plus',
  },
  {
    src: IMAGES.klccSkyline,
    alt: 'Kuala Lumpur twilight skyline ten minutes from Arte Plus Jalan Ampang',
  },
];

export function AboutSection({ lang }: AboutSectionProps) {
  const t = COPY[lang].about;
  const wrapRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const innerTrackRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoveringSlider, setHoveringSlider] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!wrapRef.current || !sectionRef.current || !innerTrackRef.current) return;

      // Across all devices: hold About headline + gallery cleanly while Hero doors open,
      // glide gallery horizontally, then smoothly scroll down to Honors pillars
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.0,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        innerTrackRef.current,
        { x: '0rem' },
        { x: () => (window.innerWidth < 640 ? '-14rem' : '-22rem'), duration: 0.6, ease: 'none' },
        0.15
      ).fromTo(
        sectionRef.current,
        { y: 0 },
        {
          y: () => {
            const el = sectionRef.current;
            if (!el) return 0;
            return -Math.max(0, el.scrollHeight - window.innerHeight + 32);
          },
          duration: 0.62,
          ease: 'power1.inOut',
        },
        0.3
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const walk = (e.pageX - dragStart.current.x) * 1.35;
    trackRef.current.scrollLeft = dragStart.current.scrollLeft - walk;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragStart.current = {
      x: e.pageX,
      scrollLeft: trackRef.current.scrollLeft,
    };
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <div ref={wrapRef} className="fhs-about-wrap" data-dark-hud="true">
      <div id="about" className="fhs-about-anchor" aria-hidden="true" />
      <div className="fhs-about-sticky">
        <section ref={sectionRef} className="fhs-about">
          {/* Floating DRAG cursor tag matching Fame Estate */}
          <div
            className="fhs-drag-tag l1 hidden lg:block"
            style={{
              transform: `translate3d(${cursorPos.x + 14}px, ${cursorPos.y + 14}px, 0)`,
              clipPath: hoveringSlider
                ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                : 'polygon(0 0, 0 0, 0 100%, 0 100%)',
              opacity: hoveringSlider ? 1 : 0,
            }}
            aria-hidden="true"
          >
            {t.dragLabel}
          </div>

          <span className="l1-t fhs-about-block-name">{t.blockName}</span>
          <h2 className="h1-t fhs-about-title">{t.title}</h2>

          {/* Horizontal Draggable Gallery matching Fame Estate's width: max-content natural-aspect slides */}
          <div
            ref={trackRef}
            className="fhs-slider-wrap"
            onMouseEnter={() => setHoveringSlider(true)}
            onMouseLeave={() => {
              setHoveringSlider(false);
              stopDragging();
            }}
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
            onMouseUp={stopDragging}
            aria-label="FHS Homestay interior gallery"
          >
            <div ref={innerTrackRef} className="flex items-stretch gap-4 h-full w-max px-2">
              {SLIDES.map((slide, idx) => (
                <div key={idx} className="fhs-slide-item bg-neutral-100">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="fhs-slide-img select-none"
                    draggable={false}
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Honors / Pillars */}
          <ul className="fhs-honors-list">
            {t.pillars.map((pillar) => (
              <li key={pillar.badge}>
                <span className="fhs-honor-name l1-t">{pillar.badge}</span>
                <p className="l1">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
