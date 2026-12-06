import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import { CLINIC_INFO } from '../content/clinic';
import {
  AUTHENTIC_CLINIC_GALLERY,
  type AuthenticGalleryMoment,
} from '../content/professionals';
import { EditorialImage } from './EditorialImage';

export function FaineExperience() {
  const [lightboxItem, setLightboxItem] =
    useState<AuthenticGalleryMoment | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section
      id="galeria-instagram"
      className="bg-[#FAF8F5] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#292522]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-editorial text-[#856363]">
              Momentos de cuidado · {CLINIC_INFO.instagramHandle}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.06] text-[#292522]">
              Um olhar mais próximo da rotina Faine
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#59483D]">
              Registros autênticos de atendimento, bastidores e equipe. Para
              reels e publicações diárias, acesse nosso perfil oficial no
              Instagram.
            </p>
          </div>

          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial self-start rounded-full bg-[#856363] px-6 py-3.5 text-[#FAF8F5] hover:bg-[#59483D] lg:self-end"
          >
            <span>Acompanhe a Faine no Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>

        {/* Clean architectural 7-photo clinical gallery with rounded corners */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {AUTHENTIC_CLINIC_GALLERY.map((item, idx) => {
            const colLayouts = [
              'lg:col-span-4',
              'lg:col-span-4',
              'lg:col-span-4',
              'lg:col-span-3',
              'lg:col-span-3',
              'lg:col-span-3',
              'lg:col-span-3',
            ];

            return (
              <div
                key={item.id}
                className={colLayouts[idx] ?? 'lg:col-span-4'}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Ampliar foto: ${item.title}`}
                  className="group block w-full cursor-pointer text-left"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[#292522]/10 bg-[#EEE4DD]">
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      imgClassName="aspect-[4/5] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#292522] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="mt-3 px-0.5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#856363]">
                      {item.category}
                    </p>
                    <p className="mt-0.5 font-display text-xl text-[#292522]">
                      {item.title}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292522]/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#FAF8F5] p-5 text-[#292522] sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#292522]/12 pb-3">
              <div>
                <p className="eyebrow-editorial text-[#856363]">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-1 font-display text-2xl text-[#292522]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Fechar ampliação"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#292522]/20 text-[#292522] hover:bg-[#EEE4DD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60svh] overflow-hidden rounded-2xl bg-[#EEE4DD]">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[60svh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#59483D]">
              <span>Fonte: {lightboxItem.sourceNote}</span>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial rounded-full bg-[#856363] px-5 py-2.5 text-[#FAF8F5]"
              >
                <span>Ver no Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
