import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES, Lang } from '../data/homestayData';
import { WhyChooseAndTicker } from './WhyChooseAndTicker';
import { HighlightsSplit } from './HighlightsSplit';
import { TeamAndContact } from './TeamAndContact';

gsap.registerPlugin(ScrollTrigger);

interface AnimStageWrapperProps {
  lang: Lang;
  onBookClick: () => void;
  preselectedSuite: string;
}

/**
 * Sticky 3D Flipping Card Stage (.anim-image-place):
 * Starts over WhyChoose with the lady overlooking the sunset, follows the scroll
 * past the Ticker into Highlights/Partnership, smoothly flips 180° at Highlight 1->2,
 * flips another 180° at Highlight 2->3 into the Host/Founder portrait, and hands off
 * seamlessly into #team-slider-main inside TeamSlider.
 */
export function AnimStageWrapper({
  lang,
  onBookClick,
  preselectedSuite,
}: AnimStageWrapperProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const perspectiveRef = useRef<HTMLDivElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const highlightsZoneRef = useRef<HTMLDivElement>(null);
  const pointRefs = useRef<(HTMLDivElement | null)[]>([]);
  const teamSectionRef = useRef<HTMLElement>(null);

  const [frontIsHost, setFrontIsHost] = useState(false);
  const [cardHandedOff, setCardHandedOff] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!cardWrapRef.current || !highlightsZoneRef.current || !perspectiveRef.current) return;

      // Silky, measured 2-stage 3D flip scrubbed smoothly across the full Highlights runway
      const flipTl = gsap.timeline({
        scrollTrigger: {
          trigger: highlightsZoneRef.current,
          start: 'top 45%',
          end: 'bottom 70%',
          scrub: 1.0,
          onUpdate: (self) => {
            // Swap front image from sunset lady to Founder/Host while Back face (masterSuite) is facing viewer
            setFrontIsHost(self.progress >= 0.46);
          },
        },
      });

      flipTl
        // Flip #1: Sunset Lady -> Master Suite (smooth 0° -> 180°)
        .to(cardWrapRef.current, { rotateY: 180, duration: 0.32, ease: 'power1.inOut' }, 0.12)
        // Brief pause on Master Suite, then Flip #2: Master Suite -> Founder/Host (smooth 180° -> 360°)
        .to(cardWrapRef.current, { rotateY: 360, duration: 0.32, ease: 'power1.inOut' }, 0.56);

      // Seamless handoff to #team-slider-main once TeamSlider reaches top: 0
      if (teamSectionRef.current) {
        ScrollTrigger.create({
          trigger: teamSectionRef.current,
          start: 'top top+=2',
          onEnter: () => setCardHandedOff(true),
          onLeaveBack: () => setCardHandedOff(false),
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="fhs-anim-image-place">
      {/* Sticky 3D Flipping Card Overlay spanning WhyChoose -> Ticker -> Highlights -> top of TeamSlider */}
      <div className="fhs-image-wrap" style={{ height: 'calc(100% - 100dvh)' }}>
        <div className="fhs-image-sticky">
          <div
            ref={perspectiveRef}
            className="fhs-perspective-image"
            style={{
              opacity: cardHandedOff ? 0 : 1,
              transition: 'opacity 0.18s ease',
            }}
          >
            <div ref={cardWrapRef} className="fhs-card-wrap">
              {/* Front Face: Lady looking at sunset -> swaps to Founder/Host portrait while facing away */}
              <div className="fhs-card-face">
                <img
                  src={frontIsHost ? IMAGES.hostPortrait : IMAGES.cloudLounge}
                  alt={
                    frontIsHost
                      ? 'Farok — Founder and Lead Host at FHS Homestay'
                      : 'Guest looking at Kuala Lumpur sunset skyline from Cloud Podium'
                  }
                  className="inner-img"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Back Face: Master Bedroom Suite at Arte Plus */}
              <div className="fhs-card-face back">
                <img
                  src={IMAGES.masterSuite}
                  alt="FHS Homestay two-bedroom master suite at Arte Plus"
                  className="inner-img"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 5 & 6: Why Choose + Ticker */}
      <WhyChooseAndTicker lang={lang} />

      {/* Section 7: Partnership / Stay Highlights (triggers smooth Flip 1 & Flip 2) */}
      <div ref={highlightsZoneRef}>
        <HighlightsSplit lang={lang} onBookClick={onBookClick} pointRefs={pointRefs} />
      </div>

      {/* Section 8: Team Slider (receives handoff at #team-slider-main) + Contact Crimson Wipe */}
      <TeamAndContact
        lang={lang}
        preselectedSuite={preselectedSuite}
        teamSectionRef={teamSectionRef}
        cardHandedOff={cardHandedOff}
      />
    </div>
  );
}
