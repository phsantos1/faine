import type { ChangeEvent } from 'react';
import { ArrowRight, Upload } from 'lucide-react';
import { CLINIC_INFO } from '../content/clinic';
import { APP_CONFIG } from '../lib/config';
import { FaineWordmark } from './Header';

interface FooterProps {
  hasCustomHeroVideo: boolean;
  onUploadHeroVideo: (objectUrl: string | null) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export function Footer({
  hasCustomHeroVideo,
  onUploadHeroVideo,
  onOpenBooking,
}: FooterProps) {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onUploadHeroVideo(url);
  };

  return (
    <footer className="border-t border-[#292522]/10 bg-[#FAF8F5] pt-14 pb-10 text-[#59483D]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Col 1: Brand mark & legal */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-3">
            <div>
              <FaineWordmark />
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#856363]">
                {CLINIC_INFO.linktreeBio}
              </p>
            </div>

            <div className="space-y-1 text-[11px] leading-relaxed text-[#7B6C66]">
              <p>
                © {new Date().getFullYear()} {CLINIC_INFO.brandName}.
              </p>
              <p>{CLINIC_INFO.catalogNotice}</p>
            </div>
          </div>

          {/* Col 2: Categorias */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#292522]">
              Tratamentos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#tratamentos" className="hover:text-[#292522]">
                  Rosto (11)
                </a>
              </li>
              <li>
                <a href="#tratamentos" className="hover:text-[#292522]">
                  Lábios (3)
                </a>
              </li>
              <li>
                <a href="#tratamentos" className="hover:text-[#292522]">
                  Corpo (5)
                </a>
              </li>
              <li>
                <a href="#bem-estar" className="hover:text-[#292522]">
                  Rituais de Bem-estar (6)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Clínica */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#292522]">
              A clínica
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#manifesto" className="hover:text-[#292522]">
                  Sobre a Faine
                </a>
              </li>
              <li>
                <a href="#profissionais" className="hover:text-[#292522]">
                  Especialistas
                </a>
              </li>
              <li>
                <a href="#galeria-instagram" className="hover:text-[#292522]">
                  Momentos de cuidado
                </a>
              </li>
              <li>
                <a href="#duvidas" className="hover:text-[#292522]">
                  Dúvidas frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contato */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#292522]">
              Contato
            </h3>
            <div className="mt-4 space-y-2 text-sm">
              <p>{CLINIC_INFO.addressLine1}</p>
              <p className="text-xs text-[#7B6C66]">
                {CLINIC_INFO.addressLine2}
              </p>
              <p className="pt-1 font-medium text-[#292522] tabular-nums">
                {CLINIC_INFO.whatsappDisplay}
              </p>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs text-[#856363] underline underline-offset-4 hover:text-[#292522]"
              >
                {CLINIC_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Col 5: Reference right-corner quick booking box */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[#292522]/10 bg-[#EEE4DD]/70 p-6">
              <h3 className="font-display text-2xl font-normal text-[#292522]">
                Agendar atendimento
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#59483D]">
                Selecione o procedimento desejado e gere sua mensagem pronta
                para confirmar disponibilidade no WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-editorial mt-5 w-full cursor-pointer rounded-full bg-[#856363] py-3 text-[#FAF8F5] hover:bg-[#59483D]"
              >
                <span>Solicitar horário</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Utility / Demo Mode notice or clean public clinic footer bar */}
        {APP_CONFIG.demoMode ? (
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#292522]/10 pt-6 text-[11px] text-[#7B6C66] lg:flex-row lg:items-center">
            <p>
              Modo demonstração editorial ativo: o fluxo de agendamento gera e
              copia a mensagem estruturada sem envio automático à clínica.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#292522]/20 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#59483D] transition-colors hover:border-[#292522] hover:text-[#292522]">
                <Upload className="h-3 w-3" />
                <span>
                  {hasCustomHeroVideo
                    ? 'Trocar vídeo do hero'
                    : 'Testar vídeo no hero (MP4/WebM)'}
                </span>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
              {hasCustomHeroVideo ? (
                <button
                  type="button"
                  onClick={() => onUploadHeroVideo(null)}
                  className="cursor-pointer text-[10px] uppercase tracking-[0.14em] text-[#856363] underline underline-offset-4 hover:text-[#292522]"
                >
                  Restaurar capa editorial
                </button>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#292522]/10 pt-6 text-[11px] text-[#7B6C66] sm:flex-row sm:items-center">
            <p>
              {CLINIC_INFO.addressLine1} · {CLINIC_INFO.addressLine2}
            </p>
            <p>Atendimento individualizado com horário reservado.</p>
          </div>
        )}
      </div>
    </footer>
  );
}
