import { CalendarCheck2, ClipboardList, Heart, Sparkles } from 'lucide-react';

const JOURNEY_STEPS = [
  {
    icon: ClipboardList,
    title: 'Avaliação individual',
    description: 'Escuta atenta e leitura cuidadosa das necessidades da pele e do corpo.',
  },
  {
    icon: Sparkles,
    title: 'Escolha sob medida',
    description: 'Indicação transparente dos procedimentos ou rituais ideais para você.',
  },
  {
    icon: Heart,
    title: 'Atendimento sem pressa',
    description: 'Sessão realizada com hora marcada em ambiente acolhedor e reservado.',
  },
  {
    icon: CalendarCheck2,
    title: 'Continuidade',
    description: 'Orientações de cuidado e acompanhamento respeitando seu tempo.',
  },
] as const;

export function CareJourney() {
  return (
    <section
      id="jornada"
      className="bg-[#FAF8F5] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <h2 className="text-center font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-normal tracking-[-0.015em] text-[#292522]">
          Uma abordagem cuidadosa em cada etapa
        </h2>

        <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting subtle line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:left-[12%] lg:right-[12%] lg:top-6 lg:h-px lg:bg-[#292522]/12"
          />

          {JOURNEY_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B18F90]/50 bg-[#856363] text-[#FAF8F5] shadow-sm">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-sans text-[14px] font-semibold text-[#292522]">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[230px] text-xs leading-relaxed text-[#7B6C66]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
