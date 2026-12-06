import { CalendarClock, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: Sparkles,
    title: 'Especialistas graduadas',
    description: 'Atuação direta de Kristiane e Patrícia (UNIFOR-MG)',
  },
  {
    icon: ShieldCheck,
    title: 'Avaliação individual',
    description: 'Cada protocolo respeita as particularidades da sua pele',
  },
  {
    icon: HeartHandshake,
    title: 'Escuta sem pressa',
    description: 'Atendimento humanizado e próximo em Formiga — MG',
  },
  {
    icon: CalendarClock,
    title: 'Horário reservado',
    description: 'Sala exclusiva com agendamento prévio desde 2018',
  },
] as const;

export function CareTrustStrip() {
  return (
    <section
      aria-label="Diferenciais de atendimento Faine"
      className="bg-[#FAF8F5] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b border-[#292522]/10 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B18F90]/35 bg-[#EEE4DD]/70 text-[#856363]">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <h2 className="font-sans text-[14px] font-semibold text-[#292522]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#7B6C66]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
