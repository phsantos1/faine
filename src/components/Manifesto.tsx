import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLINIC_INFO } from '../content/clinic';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

const CLINIC_METRICS = [
  {
    value: '2018',
    label: 'atuação contínua em Formiga — MG',
  },
  {
    value: '25',
    label: 'protocolos oficiais na carta de serviços',
  },
  {
    value: '2',
    label: 'especialistas graduadas à frente do cuidado',
  },
] as const;

export function Manifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-clinic-bento]', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="bg-[#FAF8F5] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div
          data-clinic-bento
          className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#292522]/10 bg-[#EEE4DD]/55 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
        >
          {/* Left: Authentic Faine clinic interior room */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <EditorialImage
                src={CLINIC_INFO.mediaAssets.clinicRoom}
                alt="Sala de atendimento da Faine Clínica de Estética no Central Shopping em Formiga com iluminação acolhedora"
                imgClassName="aspect-[16/11] object-cover"
              />
            </div>
          </div>

          {/* Center: Institutional story */}
          <div className="lg:col-span-4">
            <p className="eyebrow-editorial text-[#856363]">Sobre a clínica</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,2.9vw,2.6rem)] font-normal leading-[1.08] text-[#292522]">
              Cuidado atento em cada detalhe
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#59483D]">
              Desde 2018 no Centro de Formiga, a Faine une avaliação individual,
              técnica dermatofuncional e acolhimento reservado para respeitar o
              ritmo natural da sua pele.
            </p>

            <ul className="mt-5 space-y-2 text-xs text-[#59483D]">
              <li className="flex items-center gap-2.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#856363]" />
                <span>Avaliação prévia individual antes do procedimento</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#856363]" />
                <span>Ambiente reservado no Central Shopping</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#856363]" />
                <span>Horário previamente agendado, sem esperas</span>
              </li>
            </ul>
          </div>

          {/* Right: Verified studio figures (zero fabricated counts) */}
          <dl className="grid grid-cols-3 gap-4 border-t border-[#292522]/12 pt-6 lg:col-span-3 lg:grid-cols-1 lg:gap-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {CLINIC_METRICS.map((item) => (
              <div key={item.label}>
                <dt className="font-display text-3xl font-normal leading-none text-[#292522] sm:text-4xl tabular-nums">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-snug text-[#7B6C66]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
