import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY, IMAGES, Lang } from '../data/homestayData';
import { Logo3D } from './Logo3D';

gsap.registerPlugin(ScrollTrigger);

interface LocationsAndFooterProps {
  lang: Lang;
}

const FLOAT_CARDS = [IMAGES.heroLiving, IMAGES.masterSuite, IMAGES.cloudLounge, IMAGES.organicPool];

export function LocationsAndFooter({ lang }: LocationsAndFooterProps) {
  const locSectionRef = useRef<HTMLElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const logo3dWrapRef = useRef<HTMLDivElement>(null);
  const logoGlideRef = useRef<HTMLDivElement>(null);
  const logoFloatRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState(0);
  const [klTime, setKlTime] = useState('');

  const tLoc = COPY[lang].locations;
  const tFooter = COPY[lang].footer;
  const currentTab = tLoc.tabs[activeTab];

  // Live Kuala Lumpur (Asia/Kuala_Lumpur) clock matching Fame Estate real-time city clocks
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kuala_Lumpur',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setKlTime(`(${formatted})`);
      } catch {
        setKlTime('(12:00:00)');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (logo3dWrapRef.current) {
        logo3dWrapRef.current.style.transform = 'scale(1)';
        logo3dWrapRef.current.style.opacity = '1';
      }
      if (logoGlideRef.current) {
        const w = window.innerWidth;
        if (w < 768) {
          logoGlideRef.current.style.transform = 'translate3d(-38vw, -58dvh, 0) scale(3.2)';
        } else if (w < 1024) {
          logoGlideRef.current.style.transform = 'translate3d(-46vw, -24dvh, 0) scale(3.6)';
        } else {
          logoGlideRef.current.style.transform = 'translate3d(-54vw, -25dvh, 0) scale(4.8)';
        }
      }
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Scroll-driven upward parallax of the 4 vertical preview cards in Locations (active across ALL devices)
      if (locSectionRef.current && cardsTrackRef.current) {
        gsap.fromTo(
          cardsTrackRef.current,
          { y: '18dvh' },
          {
            y: '-120dvh',
            ease: 'none',
            scrollTrigger: {
              trigger: locSectionRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 2. Phase A: 3D FHS emblem scales in small (scale 0 -> 1) at bottom-right while finishing Locations
      if (locSectionRef.current && logo3dWrapRef.current) {
        gsap.fromTo(
          logo3dWrapRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: locSectionRef.current,
              start: '35% top',
              end: '85% bottom',
              scrub: 0.9,
            },
          }
        );
      }

      // 3. Phase B: As Footer enters viewport, FHS emblem grows large and glides smoothly to center,
      // dynamically adapting target scale & offset to Desktop, Tablet, or Mobile viewport dimensions
      if (footerRef.current && logoGlideRef.current) {
        gsap.fromTo(
          logoGlideRef.current,
          { scale: 1, x: 0, y: 0 },
          {
            scale: () => {
              const w = window.innerWidth;
              if (w < 768) return 3.35;
              if (w < 1024) return 3.85;
              return 4.8;
            },
            x: () => {
              const w = window.innerWidth;
              if (w < 768) return -Math.round(w * 0.42);
              if (w < 1024) return -Math.round(w * 0.48);
              return -Math.round(w * 0.54);
            },
            y: () => {
              const w = window.innerWidth;
              const h = window.innerHeight;
              if (w < 768) return -Math.round(h * 0.54);
              if (w < 1024) return -Math.round(h * 0.24);
              return -Math.round(h * 0.25);
            },
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 96%',
              end: 'top 10%',
              scrub: 1.0,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 4. Gentle weightless floating motion so the centered FHS emblem feels alive across all devices
      if (logoFloatRef.current) {
        gsap.to(logoFloatRef.current, {
          y: -12,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Live Viewport-Adaptive 3D Sculptural FHS Emblem across Mobile, Tablet & Desktop */}
      <div ref={logo3dWrapRef} className="fhs-lottie-logo-wrap" aria-hidden="true">
        <div ref={logoGlideRef} className="w-full h-full origin-center">
          <div ref={logoFloatRef} className="w-full h-full">
            <Logo3D />
          </div>
        </div>
      </div>

      {/* Locations Sticky Showcase (uniform behavior on mobile, tablet, desktop) */}
      <section ref={locSectionRef} className="fhs-locations" data-dark-hud="false">
        <div className="fhs-locations-runway">
          <div className="fhs-locations-sticky flex flex-col justify-between md:block px-3 md:px-0 py-14 md:py-0">
            {/* Background crossfade */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
              {tLoc.tabs.map((tab, idx) => (
                <img
                  key={tab.tab}
                  src={tab.bgImage}
                  alt={tab.title}
                  className="inner-img"
                  referrerPolicy="no-referrer"
                  style={{
                    opacity: activeTab === idx ? 1 : 0,
                    transform: activeTab === idx ? 'scale(1)' : 'scale(1.12)',
                    transition: 'opacity 0.7s ease, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              ))}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(60% 60% at 50% 50%, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.85) 100%)',
                }}
              />
            </div>

            {/* Left Tabs & Headline */}
            <div className="relative md:absolute md:left-[3rem] lg:left-[18.5rem] md:top-1/2 md:-translate-y-1/2 w-full md:w-[26rem] lg:w-[35rem] z-10 mt-4 md:mt-0">
              <ul className="flex items-center gap-4 mb-3 md:mb-4 lg:ml-24">
                {tLoc.tabs.map((tab, idx) => (
                  <li key={tab.tab}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`l1 transition-opacity duration-300 ${
                        activeTab === idx ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                      }`}
                    >
                      <span className="fhs-text-wipe l1" data-text={tab.tab}>
                        <span>{tab.tab}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <p className="h1 text-white w-full md:w-[90%] mb-5 md:mb-8">{currentTab.title}</p>

              <a
                href={currentTab.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block lg:ml-24"
              >
                <span
                  className="fhs-pill-btn l1"
                  style={
                    {
                      '--text-color': '#ffffff',
                      '--hover-text-color': '#000000',
                      '--hover-bg-color': '#ffffff',
                    } as React.CSSProperties
                  }
                >
                  <span className="wrap-text hidden">{tLoc.showOnMap}</span>
                  <span className="wrap-text hover">{tLoc.showOnMap}</span>
                  <span className="btn-hover-bg" />
                </span>
              </a>
            </div>

            {/* Right Location Description */}
            <div className="relative md:absolute md:right-[1.5rem] lg:right-[6.5rem] md:top-[4.5rem] lg:top-[6.5rem] w-[calc(100%-8rem)] md:w-[15rem] lg:w-[17rem] z-10 mb-4 md:mb-0">
              <p className="l1-t text-white mb-2" style={{ textIndent: '2.5rem' }}>
                {currentTab.officeName}
              </p>
              <p className="l1 text-white leading-relaxed">{currentTab.description}</p>
            </div>

            {/* Staggered Floating Parallax Thumbnails (live across Mobile, Tablet, and Desktop!) */}
            <div
              ref={cardsTrackRef}
              className="flex flex-col gap-3 md:gap-4 absolute right-3 md:left-[54vw] lg:left-[54.5rem] top-full w-[7.25rem] md:w-[9.5rem] lg:w-[11rem] z-10 pointer-events-none"
            >
              {FLOAT_CARDS.map((src, idx) => (
                <div key={idx} className="relative w-full h-[10.5rem] md:h-[14rem] lg:h-[17rem] overflow-hidden">
                  <img
                    src={src}
                    alt={`Arte Plus Kuala Lumpur preview ${idx + 1}`}
                    className="inner-img"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Khaki / Concrete Editorial Footer with dedicated upper stage on mobile so floating 3D FHS emblem fits gracefully */}
      <footer ref={footerRef} className="fhs-footer" data-dark-hud="true">
        <div className="fhs-footer-logo-spacer" aria-hidden="true" />

        <div className="fhs-footer-wrap-content text-black">
          <div className="grid grid-cols-2 md:flex md:flex-row items-start gap-4 mb-6 md:mb-8">
            {/* Location 1 */}
            <div className="fhs-footer-contact-part">
              <p className="l1-t mb-2" style={{ textIndent: '2rem' }}>
                {tFooter.klHeader}
              </p>
              <a href="tel:+60189778279" className="block mb-1 w-max">
                <span
                  className="fhs-text-wipe l1"
                  data-text="+60 18-977 8279"
                  style={{ '--text-color': '#000000' } as React.CSSProperties}
                >
                  <span>+60 18-977 8279</span>
                </span>
              </a>
              <span className="l1-t block">{tFooter.hostLabel}</span>
              <a
                href="https://fhshomestay.blogspot.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block my-2 w-max max-w-full"
              >
                <span
                  className="fhs-text-wipe l1"
                  data-text="fhshomestay.blogspot.com"
                  style={{ '--text-color': '#000000' } as React.CSSProperties}
                >
                  <span>fhshomestay.blogspot.com</span>
                </span>
              </a>
              <p className="l1 mb-2 leading-snug">
                Arte Plus, Jalan Bemban, Off Jalan Ampang, 55000 KL
              </p>
              <span className="l1-t">{klTime}</span>
            </div>

            {/* Rates & Check-in Hours */}
            <div className="fhs-footer-contact-part">
              <p className="l1-t mb-2" style={{ textIndent: '2rem' }}>
                {tFooter.ratesHeader}
              </p>
              <p className="l1 mb-1">{tFooter.ratesSub}</p>
              <span className="l1-t block mb-2">Towers 1 · 2 · 3</span>
              <p className="l1 mb-2 leading-snug">
                Check-in 3:00 PM – 10:00 PM
                <br />
                Check-out 8:00 AM – 12:00 PM
              </p>
              <span className="l1-t">{klTime}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:block gap-4">
            {/* Booking Channels / Social */}
            <div className="fhs-footer-contact-part md:mb-8">
              <p className="l1-t mb-2" style={{ textIndent: '2rem' }}>
                {tFooter.channelsHeader}
              </p>
              <div className="flex flex-col gap-1">
                {[
                  { label: 'blogspot', href: 'https://fhshomestay.blogspot.com/' },
                  { label: 'whatsapp', href: 'https://wa.me/60189778279' },
                  {
                    label: 'booking.com',
                    href: 'https://www.booking.com/searchresults.html?ss=FHS+Homestay+Arte+Plus+Jalan+Ampang',
                  },
                  {
                    label: 'airbnb',
                    href: 'https://www.airbnb.com/s/Arte-Plus-Jalan-Ampang-Kuala-Lumpur/homes',
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-max"
                  >
                    <span
                      className="fhs-text-wipe l1"
                      data-text={link.label}
                      style={{ '--text-color': '#000000' } as React.CSSProperties}
                    >
                      <span>{link.label}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Legal & Copyright */}
            <div className="fhs-footer-contact-part">
              <p className="l1-t mb-2" style={{ textIndent: '2rem' }}>
                {tFooter.rulesHeader}
              </p>
              <div className="flex flex-col gap-1">
                {tFooter.rulesLinks.map((rule) => (
                  <a
                    key={rule.label}
                    href={rule.href}
                    target={rule.href.startsWith('http') ? '_blank' : undefined}
                    rel={rule.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block w-max"
                  >
                    <span
                      className="fhs-text-wipe l1"
                      data-text={rule.label}
                      style={{ '--text-color': '#000000' } as React.CSSProperties}
                    >
                      <span>{rule.label}</span>
                    </span>
                  </a>
                ))}
              </div>
              <p className="l1 mt-2 w-max">{tFooter.rights}</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
