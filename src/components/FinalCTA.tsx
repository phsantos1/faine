import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../content/clinic';

interface FinalCTAProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function FinalCTA({ onOpenBooking }: FinalCTAProps) {
  return (
    <section className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-[#292522]/10 bg-[#EEE4DD]">
          <div className="relative h-56 w-full sm:h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
            <img
              src={CLINIC_INFO.mediaAssets.closingSilk}
              alt="Seda marfim suspensa em luz dourada suave"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-right"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-52 lg:bg-gradient-to-r lg:from-[#EEE4DD] lg:via-[#EEE4DD]/70 lg:to-transparent"
            />
          </div>

          <div className="relative z-10 max-w-xl px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
            <p className="eyebrow-editorial text-[#856363]">
              {CLINIC_INFO.signature}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.06] text-[#292522]">
              Seu momento de cuidado começa aqui
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#59483D]">
              Escolha seu procedimento ou ritual de bem-estar, selecione o
              melhor período e gere sua solicitação para confirmação de horário.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-editorial cursor-pointer rounded-full bg-[#856363] px-7 py-3.5 text-[#FAF8F5] hover:bg-[#59483D]"
              >
                <span>Agendar pelo WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
