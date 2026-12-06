import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../content/clinic';

interface LocationProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function Location({ onOpenBooking }: LocationProps) {
  return (
    <section
      id="localizacao"
      className="bg-[#FAF8F5] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[#292522]/10 bg-[#EEE4DD]/55 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow-editorial text-[#856363]">
              Localização e contato
            </p>
            <address className="mt-3 not-italic">
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.08] text-[#292522]">
                {CLINIC_INFO.addressLine1}
              </h2>
              <p className="mt-1.5 text-sm text-[#59483D]">
                {CLINIC_INFO.addressLine2}
              </p>
            </address>

            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial mt-6 rounded-full border border-[#292522]/20 bg-[#FAF8F5] px-5 py-2.5 text-[#292522] hover:border-[#292522]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#856363]" strokeWidth={1.6} />
              <span>Abrir no Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#292522]/12 pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#856363]">
                WhatsApp
              </p>
              <p className="mt-2 font-display text-2xl text-[#292522] tabular-nums">
                {CLINIC_INFO.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-[#7B6C66]">
                Atendimento por horário agendado
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#856363] hover:text-[#292522]"
              >
                <span>Preparar mensagem</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#856363]">
                Instagram oficial
              </p>
              <p className="mt-2 break-words font-display text-xl text-[#292522] sm:text-2xl">
                {CLINIC_INFO.instagramHandle}
              </p>
              <p className="mt-1 text-xs text-[#7B6C66]">
                Rotina e cuidados da clínica
              </p>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#856363] hover:text-[#292522]"
              >
                <span>Visitar perfil</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
