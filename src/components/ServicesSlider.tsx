import { useEffect, useRef, useState } from 'react';
import { COPY, Lang } from '../data/homestayData';

interface ServicesSliderProps {
  lang: Lang;
  onBookClick: () => void;
}

export function ServicesSlider({ lang, onBookClick }: ServicesSliderProps) {
  const t = COPY[lang].services;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [waveProgress, setWaveProgress] = useState(32);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const activeSlide = t.slides[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + t.slides.length) % t.slides.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % t.slides.length);
  };

  // Gentle synthesized ambient chill chord pad when Play is toggled
  const toggleAmbientAudio = () => {
    if (isPlaying) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.15);
      }
      setIsPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(ctx.destination);

        // Warm major-9th lo-fi ambient pad frequencies
        const freqs = [196.0, 246.94, 293.66, 369.99];
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          osc.type = 'sine';
          osc.frequency.value = f;
          filter.type = 'lowpass';
          filter.frequency.value = 520;
          osc.connect(filter);
          filter.connect(masterGain);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainRef.current = masterGain;
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.035, audioCtxRef.current.currentTime, 0.25);
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying((prev) => !prev);
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setWaveProgress((prev) => (prev >= 100 ? 0 : prev + 1.2));
    }, 180);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const bars = [
    22, 48, 34, 72, 90, 56, 40, 82, 64, 30, 55, 88, 70, 44, 95, 62, 36, 76, 50, 28, 66, 84, 42, 60,
  ];

  return (
    <section
      id="amenities"
      className="fhs-services"
      data-dark-hud="true"
    >
      {/* Top Audio/Section Bar */}
      <div className="relative z-10">
        <div className="fhs-wrap-btn justify-between md:justify-start">
          <span className="l1-t text-white">{t.blockName}</span>

          <button
            type="button"
            onClick={toggleAmbientAudio}
            className="flex items-center gap-2 ml-4 md:ml-24 lg:ml-54 text-white l1"
          >
            <span className="inline-flex items-center justify-center w-4 h-4 border border-white/60 rounded-full text-[9px]">
              {isPlaying ? '❚❚' : '▶'}
            </span>
            <span>{isPlaying ? t.soundPlayingLabel : t.soundLabel}</span>
          </button>
        </div>

        {/* Waveform Mask Progress Bar across all devices */}
        <div
          className="flex items-center gap-1 h-8 md:h-10 mt-2 cursor-pointer px-3 md:px-0 md:ml-[3rem] lg:ml-[18.5rem] w-full max-w-[23rem]"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
            setWaveProgress(pct);
          }}
          role="slider"
          aria-label="Ambient stay soundscape progress"
          aria-valuenow={Math.round(waveProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {bars.map((heightPct, i) => {
            const barPos = (i / bars.length) * 100;
            const active = barPos <= waveProgress;
            return (
              <span
                key={i}
                className="flex-1 transition-colors duration-200"
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: active ? 'var(--c-red)' : 'rgba(0,0,0,0.14)',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-end relative z-10 px-3 md:px-0">
        {/* Title Slide */}
        <div className="md:my-auto md:w-[24rem] lg:w-[28rem] md:ml-[3rem] lg:ml-[18.5rem] mb-3 mt-3">
          <h2 className="h1 max-w-full">
            {activeSlide.titlePrefix} <i>{activeSlide.titleItalic1}</i>{' '}
            <i>{activeSlide.titleItalic2}</i>
          </h2>
        </div>

        {/* Counter + Description + Controls */}
        <div>
          <p
            className="l1-t text-black md:ml-[3rem] lg:ml-[18.5rem]"
            style={{ textIndent: '3rem' }}
          >
            0{activeIdx + 1} / 0{t.slides.length}
          </p>

          <p className="l1 mt-2 text-black md:ml-[3rem] lg:ml-[18.5rem] w-full max-w-[17rem]">
            {activeSlide.description}
          </p>

          <div className="flex items-center gap-2 mt-4 md:mt-6 md:ml-[3rem] lg:ml-[18.5rem]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous amenity"
              className="fhs-circle-btn"
            >
              <span className="wrap-icon hidden">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rotate-180">
                  <path
                    d="M10.781 8.66673L2.66659 8.66673L2.66659 7.3334L10.781 7.3334L7.20499 3.75747L8.14779 2.81467L13.3333 8.00007L8.14779 13.1855L7.20499 12.2427L10.781 8.66673Z"
                    fill="white"
                  />
                </svg>
              </span>
              <span className="wrap-icon hover">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rotate-180">
                  <path
                    d="M10.781 8.66673L2.66659 8.66673L2.66659 7.3334L10.781 7.3334L7.20499 3.75747L8.14779 2.81467L13.3333 8.00007L8.14779 13.1855L7.20499 12.2427L10.781 8.66673Z"
                    fill="black"
                  />
                </svg>
              </span>
              <span className="btn-hover-bg" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next amenity"
              className="fhs-circle-btn"
            >
              <span className="wrap-icon hidden">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M10.781 8.66673L2.66659 8.66673L2.66659 7.3334L10.781 7.3334L7.20499 3.75747L8.14779 2.81467L13.3333 8.00007L8.14779 13.1855L7.20499 12.2427L10.781 8.66673Z"
                    fill="white"
                  />
                </svg>
              </span>
              <span className="wrap-icon hover">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M10.781 8.66673L2.66659 8.66673L2.66659 7.3334L10.781 7.3334L7.20499 3.75747L8.14779 2.81467L13.3333 8.00007L8.14779 13.1855L7.20499 12.2427L10.781 8.66673Z"
                    fill="black"
                  />
                </svg>
              </span>
              <span className="btn-hover-bg" />
            </button>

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
      </div>

      {/* Right Feature Image Slider */}
      <div className="fhs-services-slider-img">
        {t.slides.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={`${slide.titlePrefix} ${slide.titleItalic1} ${slide.titleItalic2}`}
            className="inner-img"
            referrerPolicy="no-referrer"
            style={{
              opacity: activeIdx === idx ? 1 : 0,
              transform: activeIdx === idx ? 'scale(1)' : 'scale(1.14)',
              transition: 'opacity 0.65s ease, transform 1.1s cubic-bezier(0.24, 1, 0.36, 1)',
            }}
          />
        ))}
      </div>
    </section>
  );
}
