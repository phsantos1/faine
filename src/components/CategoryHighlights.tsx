import { ArrowRight } from 'lucide-react';
import type { ServiceCategoryId } from '../content/services';
import { EditorialImage } from './EditorialImage';

interface CategoryHighlightsProps {
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
}

const FEATURED_CATEGORIES: {
  id: ServiceCategoryId;
  title: string;
  description: string;
  priceFrom: string;
  imageUrl: string;
  imageAlt: string;
}[] = [
  {
    id: 'rosto',
    title: 'Estética facial',
    description:
      'Limpeza de pele profunda, peelings, toxina botulínica, microagulhamento e dermaplaning.',
    priceFrom: 'a partir de R$ 30,00',
    imageUrl: '/src/assets/images/facial_editorial_portrait_1796588972487.jpg',
    imageAlt: 'Retrato editorial de cuidados faciais com pele luminosa natural',
  },
  {
    id: 'labios',
    title: 'Cuidados labiais',
    description:
      'Protocolos Charming Lips, Lovely Lips e Cherry Lips focados em maciez, viço e cor delicada.',
    priceFrom: 'a partir de R$ 150,00',
    imageUrl: '/src/assets/images/lip_rose_macro_1796588972954.jpg',
    imageAlt: 'Fotografia macro de lábios naturais hidratados em luz suave',
  },
  {
    id: 'corpo',
    title: 'Tratamentos corporais',
    description:
      'Terapias manuais, ventosaterapia, esfoliação, laser Light Sheer e contorno corporal.',
    priceFrom: 'a partir de R$ 40,00',
    imageUrl: '/src/assets/images/body_editorial_sculptural_1796587801648.jpg',
    imageAlt: 'Composição editorial corporal com linho natural e óleo botânico',
  },
  {
    id: 'bem-estar',
    title: 'Rituais de bem-estar',
    description:
      'Hidra Relax, Basic Spa, Golden Hour, Mini Spa, Spa Day e Glow Up para desacelerar.',
    priceFrom: 'a partir de R$ 130,00',
    imageUrl: '/src/assets/images/botanical_spa_stones_1796588972522.jpg',
    imageAlt: 'Pedras aquecidas, ervas e linho em ritual de spa e relaxamento',
  },
];

export function CategoryHighlights({
  onSelectCategory,
}: CategoryHighlightsProps) {
  const handleJump = (categoryId: ServiceCategoryId) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('tratamentos');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="procedimentos"
      className="bg-[#FAF8F5] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-normal tracking-[-0.015em] text-[#292522]">
            Procedimentos em destaque
          </h2>

          <button
            type="button"
            onClick={() => handleJump('rosto')}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#59483D] transition-colors hover:text-[#292522]"
          >
            <span>Ver carta completa</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleJump(card.id)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#292522]/10 bg-[#FAF8F5] p-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B18F90] hover:shadow-[0_10px_30px_rgba(89,72,61,0.07)]"
            >
              <div className="w-full overflow-hidden rounded-xl">
                <EditorialImage
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  imgClassName="aspect-square object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between px-1.5 pb-1.5 pt-4">
                <div>
                  <h3 className="font-sans text-[15px] font-semibold text-[#292522]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7B6C66]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#292522]/8 pt-3 text-xs font-medium text-[#292522] tabular-nums">
                  <span>{card.priceFrom}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#856363] transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
