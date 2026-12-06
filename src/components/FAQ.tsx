import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CLINIC_FAQ, CLINIC_INFO } from '../content/clinic';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(CLINIC_FAQ[0].id);

  return (
    <section
      id="duvidas"
      className="relative overflow-hidden bg-[#FAF8F5] py-16 sm:py-22"
    >
      {/* Subtle silk texture backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={CLINIC_INFO.mediaAssets.ivorySilk}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#FAF8F5]/82"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="eyebrow-editorial text-[#856363]">
            Perguntas frequentes
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.2vw,3.75rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#292522]">
            Antes da sua <em className="italic text-[#856363]">primeira visita</em>
          </h2>
        </div>

        <div className="mt-14 divide-y divide-[#292522]/15 border-y border-[#292522]/15">
          {CLINIC_FAQ.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-baseline justify-between gap-6 py-6 text-left transition-colors hover:text-[#59483D]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-display text-lg italic text-[#856363] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-2xl font-normal text-[#292522] sm:text-[1.7rem]">
                        {item.question}
                      </span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-[#59483D]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={1.4} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.4} />
                      )}
                    </span>
                  </button>
                </h3>

                {isOpen ? (
                  <div
                    id={panelId}
                    className="pb-7 pl-9 pr-8 text-[15px] leading-[1.8] text-[#59483D]"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
