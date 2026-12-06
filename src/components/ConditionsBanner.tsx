import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../content/clinic';

interface ConditionsBannerProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function ConditionsBanner({ onOpenBooking }: ConditionsBannerProps) {
  return (
    <section
      id="condicoes"
      className="bg-[#FAF8F5] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-[#292522]/10 bg-[#EEE4DD]">
          {/* Right atmospheric portrait blending smoothly left */}
          <div className="relative h-56 w-full sm:h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
            <img
              src="/src/assets/images/facial_editorial_ritual_1796587800333.jpg"
              alt="Rosto em luz natural suave representando os planos de cuidado da Faine Clínica de Estética"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-52 lg:bg-gradient-to-r lg:from-[#EEE4DD] lg:via-[#EEE4DD]/70 lg:to-transparent"
            />
          </div>

          {/* Left copy zone */}
          <div className="relative z-10 max-w-xl px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <p className="eyebrow-editorial text-[#856363]">
              Condições especiais · Carta outubro de 2026
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.08] text-[#292522]">
              Até 10% OFF na aquisição de pacotes
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#59483D]">
              {CLINIC_INFO.specialConditions[1]}. Combine tratamentos faciais,
              corporais ou de depilação a laser Light Sheer após avaliação
              individual.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenBooking('Avaliação para pacote com desconto')}
                className="btn-editorial cursor-pointer rounded-full border border-[#292522]/20 bg-[#FAF8F5] px-6 py-3 text-[#292522] hover:border-[#292522] hover:bg-[#292522] hover:text-[#FAF8F5]"
              >
                <span>Solicitar avaliação</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
