import { useState } from 'react';
import { COPY, Lang } from '../data/homestayData';

interface FixedHudProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigate: (sectionId: string) => void;
  ready: boolean;
}

export function FixedHud({ lang, onToggleLang, onNavigate, ready }: FixedHudProps) {
  const [navOpen, setNavOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const t = COPY[lang].preloader;

  const handleNavClick = (id: string) => {
    setNavOpen(false);
    setMobileDrawerOpen(false);
    onNavigate(id);
  };

  const ArrowIcon = () => (
    <svg
      width="8"
      height="14"
      viewBox="0 0 8 14"
      fill="none"
      className="arrow-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M1.079 11.358L0 10.279L4.329 5.95L0.052 5.651L1.703 4L7.059 4.312L7.358 9.655L5.707 11.306L5.421 7.029L1.079 11.358Z" />
    </svg>
  );

  return (
    <>
      {/* Desktop & Tablet Fixed HUD: Navigation on LEFT, Let's Discuss on RIGHT */}
      <div
        className="fhs-fixed-screen"
        style={{
          opacity: ready ? 1 : 0,
          transition: 'opacity 0.5s ease, color 0.3s cubic-bezier(0.83, 0, 0.17, 1)',
        }}
      >
        {/* LEFT EDGE: [+] NAVIGATION + BM/EN + dropdown [1]..[7] */}
        <div className="fhs-left-anim">
          <div className={`fhs-nav-menu l1 ${navOpen ? 'active' : ''}`}>
            <button
              type="button"
              className="fhs-nav-name"
              onClick={() => setNavOpen((prev) => !prev)}
              aria-expanded={navOpen}
            >
              {t.navToggle}
            </button>

            <button
              type="button"
              className="fhs-lang-switch"
              onClick={onToggleLang}
              aria-label="Switch language"
            >
              <span>{t.langLabel}</span>
              <span>{t.langLabel}</span>
            </button>

            <ul className="fhs-nav-list">
              {t.navItems.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`l1 n${idx + 1}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    <sup>[ {idx + 1} ]</sup>
                    <span className="fhs-wrap-item">
                      <span>{item.label}</span>
                      <span>{item.label}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT EDGE: LET'S DISCUSS ↗ */}
        <div className="fhs-right-anim">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="fhs-lets-discuss l1"
            aria-label={t.bookCta}
          >
            <div className="fhs-wrap-anim-btn">
              <span>{t.bookCta}</span>
              <ArrowIcon />
            </div>
            <div className="fhs-wrap-anim-btn">
              <span>{t.bookCta}</span>
              <ArrowIcon />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Compact Header (<768px): preserves Navigation-left + Language + Discuss-right HUD with adaptive contrast */}
      <div
        className="fhs-mobile-bar"
        style={{
          opacity: ready ? 1 : 0,
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="l1"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            aria-expanded={mobileDrawerOpen}
          >
            {mobileDrawerOpen ? `[ - ] close` : `[ + ] ${t.navToggle}`}
          </button>
          <button
            type="button"
            className="l1"
            onClick={onToggleLang}
            aria-label="Switch language"
          >
            {t.langLabel}
          </button>
        </div>

        <button
          type="button"
          className="l1 flex items-center gap-1"
          onClick={() => handleNavClick('contact')}
        >
          <span>{t.bookCta}</span>
          <ArrowIcon />
        </button>
      </div>

      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-25 bg-black text-white flex flex-col justify-between p-6 pt-20 md:hidden">
          <ul className="flex flex-col gap-5">
            {t.navItems.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-baseline gap-3 text-left"
                >
                  <span className="l1-t text-neutral-400">[ 0{idx + 1} ]</span>
                  <span className="h1">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-white/15 pt-4">
            <a href="tel:+60189778279" className="l1">
              +60 18-977 8279
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="fhs-pill-btn l1"
              style={
                {
                  '--text-color': '#ffffff',
                  '--hover-text-color': '#000000',
                  '--hover-bg-color': '#ffffff',
                } as React.CSSProperties
              }
            >
              <span className="wrap-text">{t.bookCta}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
