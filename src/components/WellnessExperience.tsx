import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { CLINIC_INFO } from '../content/clinic';
import { WELLNESS_RITUALS } from '../content/services';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EditorialImage } from './EditorialImage';

interface WellnessExperienceProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function WellnessExperience({ onOpenBooking }: WellnessExperienceProps) {
  const [selectedId, setSelectedId] = useState<string>(
    WELLNESS_RITUALS[4]?.id ?? WELLNESS_RITUALS[0].id
  );
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const activeRitual =
    WELLNESS_RITUALS.find((ritual) => ritual.id === selectedId) ??
    WELLNESS_RITUALS[0];

  useEffect(() => {
    if (prefersReduced || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.45, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeRitual.id, prefersReduced]);

  return (
    <section
      id="bem-estar"
      className="bg-[#FAF8F5] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-3xl bg-[#292522] p-6 text-[#FAF8F5] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-6 border-b border-[#FAF8F5]/14 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow-editorial text-[#B18F90]">
                Rituais de bem-estar · Spa Faine
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.04] text-[#FAF8F5]">
                O tempo também é uma forma de cuidado
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B18F90] tabular-nums">
                1h30min — 3h15min
              </p>
              <p className="mt-1.5 text-sm font-light text-[#EEE4DD]/80">
                Seis combinações assinadas para pausar e se acolher.
              </p>
            </div>
          </div>

          {/* Interactive ritual selector strip */}
          <div
            role="tablist"
            aria-label="Rituais de bem-estar Faine"
            className="no-scrollbar mt-2 flex items-stretch gap-5 overflow-x-auto border-b border-[#FAF8F5]/14 lg:grid lg:grid-cols-6 lg:gap-0"
          >
            {WELLNESS_RITUALS.map((ritual, idx) => {
              const isSelected = ritual.id === activeRitual.id;
              return (
                <button
                  key={ritual.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(ritual.id)}
                  className={`relative shrink-0 cursor-pointer py-4 pr-4 text-left transition-colors lg:px-3 ${
                    isSelected
                      ? 'text-[#FAF8F5]'
                      : 'text-[#EEE4DD]/55 hover:text-[#EEE4DD]'
                  }`}
                >
                  <span className="block text-[10px] tracking-[0.2em] text-[#B18F90] tabular-nums">
                    0{idx + 1} · {ritual.duration}
                  </span>
                  <span className="mt-1 block font-display text-2xl">
                    {ritual.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#EEE4DD]/75 tabular-nums">
                    {ritual.price}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#B18F90] transition-all duration-300 ${
                      isSelected ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Stage */}
          <div
            ref={stageRef}
            className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="overflow-hidden rounded-2xl lg:col-span-7">
              <EditorialImage
                key={activeRitual.id}
                src={
                  activeRitual.imageUrl ||
                  CLINIC_INFO.mediaAssets.wellnessSanctuary
                }
                alt={activeRitual.imageAlt}
                imgClassName="aspect-[16/10] object-cover"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B18F90] tabular-nums">
                {activeRitual.price}
                {activeRitual.duration ? ` · ${activeRitual.duration}` : ''}
              </p>
              <h3 className="mt-2 font-display text-4xl font-normal text-[#FAF8F5]">
                {activeRitual.name}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#EEE4DD]/85">
                {activeRitual.summary}
              </p>

              {activeRitual.includedItems &&
              activeRitual.includedItems.length > 0 ? (
                <ul className="mt-6 space-y-2 border-t border-[#FAF8F5]/14 pt-5 text-sm text-[#EEE4DD]/90">
                  {activeRitual.includedItems.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span className="text-[#B18F90]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenBooking(activeRitual.name)}
                  className="btn-editorial cursor-pointer rounded-full bg-[#FAF8F5] px-7 py-3.5 text-[#292522] hover:bg-[#EEE4DD]"
                >
                  <span>Reservar {activeRitual.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
