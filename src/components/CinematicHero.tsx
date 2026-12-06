import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { CLINIC_INFO } from '../content/clinic';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CinematicHeroProps {
  onOpenBooking: (preselectedService?: string) => void;
  heroVideoSrc: string | null;
}

export function CinematicHero({
  onOpenBooking,
  heroVideoSrc,
}: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setVideoAvailable(false);
    if (!heroVideoSrc) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.load();
  }, [heroVideoSrc]);

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-line]', {
        yPercent: 100,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-hero-fade]',
          {
            y: 16,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.25
        )
        .fromTo(
          '[data-hero-portrait]',
          { scale: 1.04, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.15,
            clearProps: 'transform,opacity',
          },
          0.08
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const togglePlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      void videoEl.play();
      setIsPlaying(true);
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  const scrollToClinic = () => {
    const el = document.getElementById('manifesto');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="bg-[#FAF8F5] pt-2 pb-4 sm:pt-4"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        {/* Luminous sunlit architectural container modeled after reference */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F2E9E3] via-[#EADCD5] to-[#DFC8C3] shadow-[0_12px_48px_rgba(89,72,61,0.06)]">
          {/* Portrait & video stage on right */}
          <div
            data-hero-portrait
            className="relative h-[320px] w-full overflow-hidden sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]"
          >
            <img
              src={CLINIC_INFO.mediaAssets.heroPoster}
              alt="Retrato editorial de mulher em parede rosada sob luz dourada suave na Faine Clínica de Estética"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover object-[72%_20%] sm:object-[76%_25%] ${
                !videoAvailable && !prefersReduced ? 'hero-still-breathe' : ''
              }`}
            />

            {heroVideoSrc ? (
              <video
                ref={videoRef}
                src={heroVideoSrc}
                poster={CLINIC_INFO.mediaAssets.heroPoster}
                autoPlay={!prefersReduced}
                loop
                muted
                playsInline
                preload="metadata"
                onCanPlay={() => setVideoAvailable(true)}
                onError={() => setVideoAvailable(false)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  videoAvailable ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ) : null}

            {/* Seamless Silk-to-transparent blend on desktop left edge */}
            <div
              aria-hidden="true"
              className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-44 lg:bg-gradient-to-r lg:from-[#EADCD5] lg:via-[#EADCD5]/65 lg:to-transparent"
            />
          </div>

          {/* Left typographic centerpiece */}
          <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:min-h-[580px] lg:max-w-[54%] lg:px-14 lg:py-20">
            <p
              data-hero-fade
              className="eyebrow-editorial text-[#856363]"
            >
              Formiga — MG · Desde 2018
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.15rem,4.7vw,4.35rem)] font-normal uppercase leading-[0.98] tracking-[-0.015em] text-[#292522]">
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  A delicadeza
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  do cuidado na sua
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-hero-line className="block italic text-[#856363]">
                  melhor versão
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#59483D]"
            >
              Estética facial, labial, corporal e rituais de bem-estar para
              realçar sua beleza natural com escuta e precisão.
            </p>

            <div
              data-hero-fade
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onOpenBooking('Avaliação estética individual')}
                className="btn-editorial cursor-pointer rounded-full bg-[#856363] px-7 py-3.5 text-[#FAF8F5] hover:bg-[#59483D]"
              >
                <span>Agendar avaliação</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={videoAvailable ? togglePlayback : scrollToClinic}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#292522] transition-colors hover:text-[#856363]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#292522]/20 bg-[#FAF8F5]/85">
                  {videoAvailable && isPlaying ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="ml-0.5 h-3 w-3" />
                  )}
                </span>
                <span>
                  {videoAvailable
                    ? isPlaying
                      ? 'Pausar vídeo'
                      : 'Reproduzir vídeo'
                    : 'Conhecer a clínica'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
