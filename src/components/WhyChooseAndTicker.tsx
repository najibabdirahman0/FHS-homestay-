import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY, IMAGES, Lang } from '../data/homestayData';

gsap.registerPlugin(ScrollTrigger);

interface WhyChooseAndTickerProps {
  lang: Lang;
}

const TICKER_ITEMS = [
  'ARTE PLUS KL',
  'CLOUD PODIUM',
  'SWEDISH GARDEN',
  'ORGANIC POOL',
  'SUPER GYM',
  'NETFLIX 4K',
  'AIRBNB',
  'BOOKING.COM',
  'AGODA',
];

export function WhyChooseAndTicker({ lang }: WhyChooseAndTickerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const t = COPY[lang].whyChoose;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !bgImgRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImgRef.current,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} className="fhs-why-choose" data-dark-hud="true">
        <div className="fhs-why-bg">
          <img
            ref={bgImgRef}
            src={IMAGES.organicPool}
            alt="Arte Plus organic swimming pool and tropical garden terrace"
            className="inner-img"
            referrerPolicy="no-referrer"
          />
        </div>

        <p className="l1 text-center mx-auto w-[13.5rem] pt-6 text-white">
          {t.subTitle}
        </p>

        <h2 className="fhs-why-title d1 text-white">{t.title}</h2>

        <ul className="fhs-benefits">
          {t.benefits.map((b) => (
            <li key={b.name} className="text-white">
              <p className="l1-t mb-2" style={{ textIndent: '3rem' }}>
                {b.name}
              </p>
              <p className="l1 w-[12.5rem]">{b.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Seamless Marquee Ticker matching Fame Estate partner ticker */}
      <section className="fhs-ticker" data-dark-hud="true" aria-label="Arte Plus Amenities and Booking Partners">
        <div className="flex flex-nowrap overflow-hidden w-full">
          {[0, 1].map((dup) => (
            <div key={dup} className="fhs-ticker-line shrink-0">
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="l1 text-black/80 tracking-tight whitespace-nowrap flex items-center gap-3"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M5 0L10 5L5 10L0 5L5 0Z" fill="#7a0c07" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
