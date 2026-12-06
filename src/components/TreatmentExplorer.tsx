import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import gsap from 'gsap';
import { CLINIC_INFO } from '../content/clinic';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../content/services';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EditorialImage } from './EditorialImage';

interface TreatmentExplorerProps {
  activeCategoryId: ServiceCategoryId;
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export function TreatmentExplorer({
  activeCategoryId,
  onSelectCategory,
  onOpenBooking,
}: TreatmentExplorerProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id
  );
  const [expandedMobileServiceId, setExpandedMobileServiceId] = useState<
    string | null
  >(SERVICES[0].id);

  const stagePhotoRef = useRef<HTMLDivElement | null>(null);
  const stageCopyRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const activeCategory = useMemo(
    () =>
      SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
      SERVICE_CATEGORIES[0],
    [activeCategoryId]
  );

  const categoryServices = useMemo(
    () => SERVICES.filter((item) => item.category === activeCategoryId),
    [activeCategoryId]
  );

  useEffect(() => {
    const stillInCat = categoryServices.some((s) => s.id === selectedServiceId);
    if (!stillInCat && categoryServices[0]) {
      setSelectedServiceId(categoryServices[0].id);
      setExpandedMobileServiceId(categoryServices[0].id);
    }
  }, [categoryServices, selectedServiceId]);

  const activeService: ServiceItem = useMemo(() => {
    const found = categoryServices.find((s) => s.id === selectedServiceId);
    return found ?? categoryServices[0];
  }, [categoryServices, selectedServiceId]);

  useEffect(() => {
    if (prefersReduced) return;
    if (stagePhotoRef.current) {
      gsap.fromTo(
        stagePhotoRef.current,
        { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.55 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'clipPath,opacity',
        }
      );
    }
    if (stageCopyRef.current) {
      gsap.fromTo(
        stageCopyRef.current,
        { y: 8, opacity: 0.5 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [activeService.id, prefersReduced]);

  const handleCategoryChange = (categoryId: ServiceCategoryId) => {
    onSelectCategory(categoryId);
    const firstInCat = SERVICES.find((s) => s.category === categoryId);
    if (firstInCat) {
      setSelectedServiceId(firstInCat.id);
      setExpandedMobileServiceId(firstInCat.id);
    }
  };

  return (
    <section
      id="tratamentos"
      className="bg-[#FAF8F5] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#292522]/12 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow-editorial text-[#856363]">
              Carta completa · Outubro de 2026
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#292522]">
              Todos os procedimentos e valores
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Categorias de tratamentos"
            className="no-scrollbar flex items-center gap-6 overflow-x-auto pt-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategoryId;
              const count = SERVICES.filter(
                (s) => s.category === category.id
              ).length;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`relative shrink-0 cursor-pointer pb-2.5 text-left transition-colors ${
                    isSelected
                      ? 'text-[#292522]'
                      : 'text-[#7B6C66] hover:text-[#292522]'
                  }`}
                >
                  <span className="font-display text-2xl sm:text-[1.7rem]">
                    {category.title}
                  </span>
                  <span className="ml-1.5 text-[11px] text-[#856363] tabular-nums">
                    ({count})
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#856363] transition-all duration-300 ${
                      isSelected ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop interactive stage */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="sticky top-24 col-span-5 rounded-3xl border border-[#292522]/10 bg-[#EEE4DD]/45 p-6">
            <div ref={stagePhotoRef} className="overflow-hidden rounded-2xl">
              <EditorialImage
                key={activeService.id}
                src={activeService.imageUrl}
                alt={activeService.imageAlt}
                imgClassName="aspect-[4/3] object-cover"
                caption={
                  activeService.isConceptualImage
                    ? 'Imagem ilustrativa conceitual'
                    : `Registro oficial Faine · ${activeCategory.title}`
                }
              />
            </div>

            <div ref={stageCopyRef} className="mt-6 border-t border-[#292522]/12 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="eyebrow-editorial text-[#856363]">
                  {activeCategory.title}
                </span>
                <span className="text-sm font-semibold text-[#292522] tabular-nums">
                  {activeService.price}
                  {activeService.duration ? (
                    <span className="font-normal text-[#7B6C66]">
                      {' '}
                      · {activeService.duration}
                    </span>
                  ) : null}
                </span>
              </div>

              <h3 className="mt-2 font-display text-3xl font-normal text-[#292522]">
                {activeService.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#59483D]">
                {activeService.summary}
              </p>

              {activeService.priceNote ? (
                <p className="mt-2 text-xs text-[#856363]">
                  {activeService.priceNote}
                </p>
              ) : null}

              {activeService.includedItems &&
              activeService.includedItems.length > 0 ? (
                <p className="mt-3.5 border-t border-[#292522]/10 pt-3 text-xs leading-relaxed text-[#59483D]">
                  <span className="font-medium text-[#292522]">Inclui: </span>
                  {activeService.includedItems.join(' · ')}
                </p>
              ) : null}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenBooking(activeService.name)}
                  className="btn-editorial cursor-pointer rounded-full bg-[#856363] px-6 py-3.5 text-[#FAF8F5] hover:bg-[#59483D]"
                >
                  <span>Agendar este cuidado</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>

          <div className="col-span-7">
            <p className="mb-5 text-sm text-[#59483D]">
              {activeCategory.description}
            </p>

            <div className="divide-y divide-[#292522]/10 border-y border-[#292522]/10">
              {categoryServices.map((service, index) => {
                const isActive = service.id === activeService.id;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setSelectedServiceId(service.id)}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`flex w-full cursor-pointer items-baseline justify-between gap-6 rounded-xl px-4 py-4 text-left transition-colors ${
                        isActive
                          ? 'bg-[#EEE4DD]/70 text-[#292522]'
                          : 'text-[#59483D] hover:bg-[#EEE4DD]/35 hover:text-[#292522]'
                      }`}
                    >
                      <div className="min-w-0 flex-1 pr-4">
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs font-medium text-[#856363] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-2xl font-normal text-[#292522]">
                            {service.name}
                          </span>
                        </div>
                        {isActive ? (
                          <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#59483D]">
                            {service.summary}
                          </p>
                        ) : null}
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-sm font-medium text-[#292522] tabular-nums">
                          {service.price}
                        </p>
                        {service.duration ? (
                          <p className="mt-0.5 text-xs text-[#7B6C66] tabular-nums">
                            {service.duration}
                          </p>
                        ) : null}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Independent mobile view */}
        <div className="mt-8 lg:hidden">
          <div className="overflow-hidden rounded-2xl">
            <EditorialImage
              key={activeCategory.id}
              src={activeCategory.heroImageUrl}
              alt={activeCategory.heroImageAlt}
              imgClassName="aspect-[16/10] object-cover"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#59483D]">
            {activeCategory.description}
          </p>

          <div className="mt-5 divide-y divide-[#292522]/12 border-y border-[#292522]/12">
            {categoryServices.map((service, index) => {
              const isOpen = expandedMobileServiceId === service.id;
              return (
                <div key={service.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedMobileServiceId(isOpen ? null : service.id)
                    }
                    className="flex w-full cursor-pointer items-baseline justify-between gap-4 py-4 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="mr-2 text-xs text-[#856363] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl text-[#292522]">
                        {service.name}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-xs font-medium text-[#292522] tabular-nums">
                        {service.price}
                      </span>
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-[#856363]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 text-[#59483D]" />
                      )}
                    </div>
                  </button>

                  {isOpen ? (
                    <div className="pb-5 pl-6">
                      <div className="overflow-hidden rounded-xl">
                        <EditorialImage
                          src={service.imageUrl}
                          alt={service.imageAlt}
                          imgClassName="aspect-[16/10] object-cover"
                        />
                      </div>

                      {service.duration || service.priceNote ? (
                        <p className="mt-3 text-xs text-[#856363] tabular-nums">
                          {service.duration
                            ? `Duração estimada: ${service.duration}`
                            : ''}
                          {service.duration && service.priceNote ? ' · ' : ''}
                          {service.priceNote ?? ''}
                        </p>
                      ) : null}

                      <p className="mt-2 text-sm leading-relaxed text-[#59483D]">
                        {service.summary}
                      </p>

                      {service.includedItems &&
                      service.includedItems.length > 0 ? (
                        <p className="mt-2 text-xs text-[#7B6C66]">
                          Inclui: {service.includedItems.join(' · ')}
                        </p>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => onOpenBooking(service.name)}
                        className="btn-editorial mt-4 rounded-full bg-[#856363] px-5 py-2.5 text-[#FAF8F5]"
                      >
                        <span>Agendar</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-xs text-[#7B6C66]">{CLINIC_INFO.catalogNotice}</p>
      </div>
    </section>
  );
}
