import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY, Lang } from '../data/homestayData';

gsap.registerPlugin(ScrollTrigger);

interface TeamAndContactProps {
  lang: Lang;
  preselectedSuite: string;
  teamSectionRef?: React.RefObject<HTMLElement | null>;
  cardHandedOff?: boolean;
}

export function TeamAndContact({
  lang,
  preselectedSuite,
  teamSectionRef,
  cardHandedOff = true,
}: TeamAndContactProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rightDecorPlashRef = useRef<HTMLDivElement>(null);
  const pauseRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const [hostIdx, setHostIdx] = useState(0);
  const [flipDeg, setFlipDeg] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [inputFocusReady, setInputFocusReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const tHosts = COPY[lang].hosts;
  const tContact = COPY[lang].contact;
  const activeHost = tHosts.slides[hostIdx];

  useEffect(() => {
    if (preselectedSuite) {
      setMessage(`Interested in ${preselectedSuite} — `);
    }
  }, [preselectedSuite]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setInputFocusReady(true);
      if (contactRef.current) {
        contactRef.current.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
      }
      return;
    }

    const ctx = gsap.context(() => {
      // Synchronized single center-out crimson wipe across .right-decor-plash and .fhs-contact together,
      // matching Fame Estate's exact unbroken crimson column rising over sticky TeamSlider (image_7f4c358a.png)
      if (rightDecorPlashRef.current && contactRef.current && pauseRef.current) {
        gsap.fromTo(
          [rightDecorPlashRef.current, contactRef.current],
          { clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)' },
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: pauseRef.current,
              start: 'top 92%',
              endTrigger: contactRef.current,
              end: 'top 25%',
              scrub: 0.9,
            },
          }
        );

        ScrollTrigger.create({
          trigger: contactRef.current,
          start: 'top 55%',
          onEnter: () => setInputFocusReady(true),
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const cycleHost = (dir: 1 | -1) => {
    setFlipDeg((d) => d + (dir === 1 ? 180 : -180));
    window.setTimeout(() => {
      setHostIdx((prev) => (prev + dir + tHosts.slides.length) % tHosts.slides.length);
    }, 160);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const whatsappUrl = `https://wa.me/60189778279?text=${encodeURIComponent(
    `Hi Farok, I'm ${name || 'a guest'} (${phone || ''}). Inquiry for FHS Homestay @ Arte Plus: ${message}`
  )}`;

  return (
    <div ref={wrapRef} className="fhs-wrap-sticky-team">
      {/* Team / Hosts Split 50/50 Section (sticky under synced crimson Contact curtain) */}
      <section
        id="hosts"
        ref={teamSectionRef}
        className="fhs-team-slider"
        data-dark-hud="true"
      >
        {/* Left Atmospheric Visual + Host Name */}
        <div className="fhs-slider-part left overflow-hidden">
          {tHosts.slides.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.bgImage}
              alt={slide.name}
              className="inner-img"
              referrerPolicy="no-referrer"
              style={{
                opacity: hostIdx === idx ? 1 : 0,
                transform: hostIdx === idx ? 'scale(1)' : 'scale(1.16)',
                transition: 'opacity 0.7s ease, transform 1.2s cubic-bezier(0.24, 1, 0.36, 1)',
              }}
            />
          ))}

          <button
            type="button"
            onClick={() => cycleHost(-1)}
            className="l1 text-white absolute right-2 top-1/2 -translate-y-1/2 p-2 z-10 hover:opacity-70 transition-opacity"
          >
            {tHosts.prev}
          </button>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] z-10 text-center pointer-events-none">
            <h2 className="h1 text-white">{activeHost.name}</h2>
          </div>
        </div>

        {/* Right Portrait Frame (#team-slider-main receives handoff from sticky flipping card) */}
        <div className="fhs-slider-part right relative">
          <button
            type="button"
            onClick={() => cycleHost(1)}
            className="l1 text-black absolute left-2 top-1/2 -translate-y-1/2 p-2 z-10 hover:opacity-60 transition-opacity"
          >
            {tHosts.next}
          </button>

          <div
            id="team-slider-main"
            className={`transition-opacity duration-150 ${
              cardHandedOff ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ perspective: '1000px' }}
          >
            <div
              className="relative overflow-hidden bg-neutral-200 cursor-pointer w-[11rem] h-[15rem] md:w-[15rem] md:h-[20rem] lg:w-[17rem] lg:h-[23rem]"
              style={{
                transform: `rotateY(${flipDeg}deg)`,
                transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              onClick={() => cycleHost(1)}
              title="Click to switch host profile"
            >
              <img
                src={activeHost.personImage}
                alt={activeHost.name}
                className="inner-img"
                style={{
                  transform: `rotateY(${flipDeg % 360 !== 0 ? 180 : 0}deg)`,
                }}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="absolute bottom-2 md:bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[18rem] text-black text-center md:text-left">
            <p className="l1-t mb-1" style={{ textIndent: '2rem' }}>
              {activeHost.position}
            </p>
            <p className="l1">{activeHost.description}</p>
          </div>
        </div>

        {/* Fame Estate .right-decor-plash synced seamlessly with .fhs-contact across all viewports */}
        <div
          ref={rightDecorPlashRef}
          className="block absolute inset-0 pointer-events-none z-20"
          style={{
            backgroundColor: 'var(--c-red)',
            clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
          }}
        />
      </section>

      <div ref={pauseRef} className="fhs-contact-reveal-pause" aria-hidden="true" />

      {/* Crimson Contact / Booking Form Section (synced center-out wipe over TeamSlider) */}
      <section
        id="contact"
        ref={contactRef}
        className="fhs-contact"
        data-dark-hud="true"
      >
        <h2 className="d1 text-black text-center mx-auto w-[calc(100%-2rem)] lg:w-[77rem]">
          {tContact.title}
        </h2>

        <p className="l1 text-black text-center mx-auto mt-10 lg:mt-12 w-[18rem]">
          {tContact.subTitle}
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-12 w-full">
            <label
              className={`fhs-wrap-input mb-4 ${inputFocusReady ? 'anim' : ''} ${
                name ? 'has-value' : ''
              }`}
            >
              <span className="input-name l1-t">{tContact.nameLabel}</span>
              <span className="placeholder l1">{tContact.namePlaceholder}</span>
              <input
                id="fhs-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h1 w-full h-full text-center text-black"
              />
            </label>

            <label
              className={`fhs-wrap-input mb-4 ${inputFocusReady ? 'anim' : ''} ${
                phone ? 'has-value' : ''
              }`}
            >
              <span className="input-name l1-t">{tContact.phoneLabel}</span>
              <span className="placeholder l1">{tContact.phonePlaceholder}</span>
              <input
                id="fhs-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                pattern="\+?[0-9\-\s]{7,18}"
                title="Enter a valid phone or WhatsApp number"
                className="h1 w-full h-full text-center text-black"
              />
            </label>

            <label
              className={`fhs-wrap-input ${inputFocusReady ? 'anim' : ''} ${
                message ? 'has-value' : ''
              }`}
            >
              <span className="input-name l1-t">{tContact.messageLabel}</span>
              <span className="placeholder l1">{tContact.messagePlaceholder}</span>
              <input
                id="fhs-message"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="h1 w-full h-full text-center text-black"
              />
            </label>

            <div className="mt-16 flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="fhs-pill-btn l1"
                style={
                  {
                    '--text-color': '#000000',
                    '--hover-text-color': '#ffffff',
                    '--hover-bg-color': '#000000',
                    opacity: submitting ? 0.6 : 1,
                  } as React.CSSProperties
                }
              >
                <span className="wrap-text hidden">
                  {submitting ? 'sending...' : tContact.send}
                </span>
                <span className="wrap-text hover">
                  {submitting ? 'sending...' : tContact.send}
                </span>
                <span className="btn-hover-bg" />
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-16 mx-auto max-w-xl text-center px-6 text-black">
            <p className="h1 mb-4">{tContact.sentTitle}</p>
            <p className="l1 mb-8">{tContact.sentSub}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fhs-pill-btn l1"
                style={
                  {
                    '--text-color': '#000000',
                    '--hover-text-color': '#ffffff',
                    '--hover-bg-color': '#000000',
                  } as React.CSSProperties
                }
              >
                <span className="wrap-text hidden">{tContact.whatsappDirect}</span>
                <span className="wrap-text hover">{tContact.whatsappDirect}</span>
                <span className="btn-hover-bg" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setMessage('');
                }}
                className="l1 underline"
              >
                send another
              </button>
            </div>
          </div>
        )}

        <p className="l1-t text-black mt-14 mx-auto lg:ml-[54.5rem] w-[14rem] text-center lg:text-left">
          {tContact.privacyNotePre}
          <a
            href="https://fhshomestay.blogspot.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {tContact.privacyLink}
          </a>
          {tContact.privacyNotePost}
        </p>
      </section>
    </div>
  );
}
