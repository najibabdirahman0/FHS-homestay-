import { COPY, IMAGES, Lang } from '../data/homestayData';

interface HighlightsSplitProps {
  lang: Lang;
  onBookClick: () => void;
  pointRefs?: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

export function HighlightsSplit({ lang, onBookClick, pointRefs }: HighlightsSplitProps) {
  const t = COPY[lang].highlights;

  return (
    <section
      id="highlights"
      className="fhs-highlights"
      data-dark-hud="true"
    >
      {/* Left Sticky Column */}
      <div className="fhs-sticky-content">
        <p className="l1-t w-[9rem]">{t.subTitle}</p>

        <h3 className="h1-t mt-12 md:mt-28 lg:mt-48 w-full md:w-[24rem] lg:w-[35rem] text-black">
          {t.title}
        </h3>

        <div className="mt-10 md:mt-auto md:ml-[4rem] lg:ml-[18.125rem] w-full md:w-[16rem] lg:w-[18.5rem]">
          <p className="l1 mb-6 md:mb-8 text-black leading-relaxed">{t.description}</p>
          <button
            type="button"
            onClick={onBookClick}
            className="fhs-pill-btn l1"
          >
            <span className="wrap-text hidden">{t.cta}</span>
            <span className="wrap-text hover">{t.cta}</span>
            <span className="btn-hover-bg" />
          </button>
        </div>
      </div>

      {/* Right Scrolling Column (clears space for the sticky 3D flipping card on every viewport!) */}
      <div className="fhs-scroller-content">
        <p className="h1">
          <i>{t.mobTitle1}</i>
          <br />
          {t.mobTitle2}
        </p>

        {/* Cross-platform metric blocks driving the 2 smooth 3D card flips */}
        <div className="flex flex-col gap-36 md:gap-48 lg:gap-56">
          {t.points.map((point, idx) => {
            const alignRight = idx % 2 === 0;
            return (
              <div
                key={point.title}
                ref={(el) => {
                  if (pointRefs) pointRefs.current[idx] = el;
                }}
                className={`w-[calc(100%-9.25rem)] md:w-full ${
                  alignRight ? 'md:text-right md:ml-auto' : 'text-left'
                }`}
              >
                <p className="h1">{point.title}</p>
                <p
                  className={`l1 mt-3 md:mt-4 w-full max-w-[15rem] ${
                    alignRight ? 'md:ml-auto' : ''
                  }`}
                >
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

