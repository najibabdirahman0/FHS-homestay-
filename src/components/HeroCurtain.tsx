import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY, IMAGES, Lang } from '../data/homestayData';

gsap.registerPlugin(ScrollTrigger);

interface HeroCurtainProps {
  lang: Lang;
}

export function HeroCurtain({ lang }: HeroCurtainProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const symbolRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const redScreenRef = useRef<HTMLDivElement>(null);
  const clip1Ref = useRef<HTMLDivElement>(null);
  const clip2Ref = useRef<HTMLDivElement>(null);
  const clip3Ref = useRef<HTMLDivElement>(null);
  const scaleSlideRef = useRef<HTMLDivElement>(null);
  const leftHalfRef = useRef<HTMLDivElement>(null);
  const rightHalfRef = useRef<HTMLDivElement>(null);

  const t = COPY[lang].hero;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.15,
        },
      });

      // Stage 1: Hero typography recedes calmly as crimson center ribbon opens
      tl.to(
        [heroTitleRef.current, symbolRef.current, circleRef.current],
        { opacity: 0.08, scale: 0.96, duration: 0.16, ease: 'power2.out' },
        0
      )
        .fromTo(
          redScreenRef.current,
          { scaleX: 0.0055, scaleY: 0 },
          { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'power2.inOut' },
          0.02
        )
        // Stage 2: Three unhurried cascading clip-path polygon wipes (including lady overlooking sunset)
        .fromTo(
          clip1Ref.current,
          { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)' },
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.2, ease: 'power2.inOut' },
          0.18
        )
        .fromTo(
          clip1Ref.current?.querySelector('img') ?? null,
          { scale: 1.25 },
          { scale: 1, duration: 0.22, ease: 'power2.out' },
          0.18
        )
        .fromTo(
          clip2Ref.current,
          { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)' },
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.2, ease: 'power2.inOut' },
          0.36
        )
        .fromTo(
          clip2Ref.current?.querySelector('img') ?? null,
          { scale: 1.25 },
          { scale: 1, duration: 0.22, ease: 'power2.out' },
          0.36
        )
        .fromTo(
          clip3Ref.current,
          { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)' },
          { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.2, ease: 'power2.inOut' },
          0.54
        )
        .fromTo(
          clip3Ref.current?.querySelector('img') ?? null,
          { scale: 1.25 },
          { scale: 1, duration: 0.22, ease: 'power2.out' },
          0.54
        )
        // Stage 3: Crimson scale-slide opens 0 -> 1 and holds cleanly until About is seated beneath
        .fromTo(
          scaleSlideRef.current,
          { scale: 0 },
          { scale: 1, duration: 0.16, ease: 'power3.inOut' },
          0.66
        )
        // Clear underlying hero layers right after About fills the viewport underneath crimson doors
        .set(
          [
            redScreenRef.current,
            clip1Ref.current,
            clip2Ref.current,
            clip3Ref.current,
            stickyRef.current?.querySelector('.fhs-hero-bg') ?? null,
            heroTitleRef.current,
            symbolRef.current,
            circleRef.current,
          ],
          { opacity: 0 },
          0.86
        )
        // Stage 4: Split crimson curtain horizontally left & right to unveil About gallery directly underneath
        .to(
          leftHalfRef.current,
          { xPercent: -100, duration: 0.14, ease: 'power3.inOut' },
          0.87
        )
        .to(
          rightHalfRef.current,
          { xPercent: 100, duration: 0.14, ease: 'power3.inOut' },
          0.87
        )
        .set(stickyRef.current, { visibility: 'hidden' }, 1.01);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="fhs-hero"
      data-dark-hud="false"
    >
      <div ref={stickyRef} className="fhs-hero-sticky">
        {/* Initial Hero Background (User-provided Cloudinary Asset) */}
        <div className="fhs-hero-bg">
          <img
            src={IMAGES.heroLiving}
            alt="FHS Homestay living room overlooking Kuala Lumpur skyline at dusk"
            className="inner-img"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Top-center dot + Bottom-center FHS architectural symbol matching Fame Estate */}
        <div ref={circleRef} className="fhs-decor-circle" />
        <div ref={symbolRef} className="fhs-symbol">
          <svg
            width="60"
            height="24"
            viewBox="0 0 60 24"
            fill="none"
            className="inner-svg"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="FHS monogram"
          >
            {/* F */}
            <path d="M2 3H16V5.4H5.2V10.6H14V12.8H5.2V21H2V3Z" fill="white" />
            {/* H */}
            <path d="M21 3H24.2V10.6H34.8V3H38V21H34.8V13H24.2V21H21V3Z" fill="white" />
            {/* S */}
            <path
              d="M44.6 16.5C45.8 18 47.8 18.8 50.2 18.8C52.9 18.8 54.6 17.7 54.6 16.1C54.6 14.6 53.3 14 49.9 13.5L48.1 13.2C44.4 12.6 42.6 11 42.6 8.3C42.6 5.2 45.4 3.5 49.6 3.5C53.2 3.5 55.9 4.7 57.4 6.6L55 8.4C53.8 6.9 51.9 6 49.6 6C47.2 6 45.8 6.9 45.8 8.2C45.8 9.5 47.1 10.2 50.2 10.6L52 10.9C56.1 11.5 58 13.1 58 15.9C58 19.3 54.9 21.4 50.1 21.4C46.2 21.4 43.3 20 42 17.9L44.6 16.5Z"
              fill="white"
            />
          </svg>
        </div>

        {/* Hierarchical Hero Lockup: Main Brand Headline + Editorial Serif Subtitle directly below */}
        <div ref={heroTitleRef} className="fhs-hero-title flex flex-col items-center gap-2 sm:gap-3 px-2">
          <h1 className="h1 text-white">{t.title}</h1>
          <p
            className="h1-t text-white/95"
            style={{ fontSize: 'clamp(1.05rem, 2vw, 2rem)', lineHeight: '1.15' }}
          >
            {t.subTitle}
          </p>
        </div>

        {/* Crimson Center Curtain */}
        <div ref={redScreenRef} className="fhs-red-screen" />

        {/* Cascading Clip-Path Slides (featuring lady overlooking sunset skyline) */}
        <div ref={clip1Ref} className="fhs-clip-slide">
          <img
            src={IMAGES.organicPool}
            alt="Organic resort swimming pool and palm garden at Arte Plus Jalan Ampang"
            className="inner-img"
            referrerPolicy="no-referrer"
          />
        </div>
        <div ref={clip2Ref} className="fhs-clip-slide">
          <img
            src={IMAGES.cloudLounge}
            alt="Guest sitting on Cloud Podium terrace overlooking the Kuala Lumpur sunset"
            className="inner-img"
            referrerPolicy="no-referrer"
          />
        </div>
        <div ref={clip3Ref} className="fhs-clip-slide">
          <img
            src={IMAGES.klccSkyline}
            alt="Kuala Lumpur twilight skyline ten minutes from Arte Plus"
            className="inner-img"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Split Crimson Scale Curtain (50/50 parting doors) */}
        <div ref={scaleSlideRef} className="fhs-scale-slide">
          <div ref={leftHalfRef} className="fhs-scale-half fhs-scale-half-left">
            <p className="fhs-scale-title h1">{t.scaleTitle}</p>
            <p className="fhs-scale-description l1">{t.scaleDescription}</p>
          </div>
          <div ref={rightHalfRef} className="fhs-scale-half fhs-scale-half-right">
            <p className="fhs-scale-title h1">{t.scaleTitle}</p>
            <p className="fhs-right-mob-desc l1">{t.scaleDescription}</p>
          </div>
        </div>
      </div>

      {/* Scroll runway driving the sticky curtain choreography */}
      <div ref={runwayRef} className="fhs-hero-runway" aria-hidden="true" />
    </section>
  );
}
