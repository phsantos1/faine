import { PROFESSIONALS, TEAM_MEDIA } from '../content/professionals';
import { EditorialImage } from './EditorialImage';

export function Professionals() {
  return (
    <section
      id="profissionais"
      className="bg-[#FAF8F5] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[#292522]/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-editorial text-[#856363]">
              As especialistas · Faine
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.06] text-[#292522]">
              O cuidado começa com quem acompanha você
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#59483D]">
              Desde 2018, Kristiane Guimarães e Patrícia de Oliveira Ramos
              conduzem pessoalmente cada avaliação e protocolo na clínica.
            </p>
          </div>

          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-5">
            <div className="col-span-7 overflow-hidden rounded-2xl">
              <EditorialImage
                src={TEAM_MEDIA.sharedStudioPortraitUrl}
                alt={TEAM_MEDIA.sharedStudioPortraitAlt}
                imgClassName="aspect-[4/5] object-cover object-top"
              />
            </div>
            <div className="col-span-5 overflow-hidden rounded-2xl">
              <EditorialImage
                src={TEAM_MEDIA.linktreePortraitUrl}
                alt={TEAM_MEDIA.linktreePortraitAlt}
                imgClassName="aspect-square object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Dedicated authentic session cards for Kristiane and Patrícia */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROFESSIONALS.map((pro, idx) => (
            <article
              key={pro.id}
              className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#292522]/10 bg-[#EEE4DD]/50 p-5 sm:grid-cols-12 sm:p-6"
            >
              <div className="overflow-hidden rounded-2xl sm:col-span-5">
                <EditorialImage
                  src={pro.photoUrl}
                  alt={pro.photoAlt}
                  imgClassName="aspect-[3/4] object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7">
                <p className="eyebrow-editorial text-[#856363]">
                  0{idx + 1} · {pro.role}
                </p>
                <h3 className="mt-2 font-display text-3xl font-normal text-[#292522]">
                  {pro.name}
                </h3>
                <p className="mt-2 text-xs font-medium text-[#59483D]">
                  {pro.credentials}
                </p>
                <p className="mt-0.5 text-xs text-[#7B6C66]">
                  {pro.experienceNote}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#59483D]">
                  {pro.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
