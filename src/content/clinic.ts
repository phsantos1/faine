import { APP_CONFIG } from '../lib/config';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  brandName: 'Faine Clínica de Estética',
  shortMark: 'FAINE',
  signature: 'THE ART OF CARE.',
  subtitle: 'A arte de cuidar',
  linktreeBio: 'Desde 2018 cuidando com afeto.',
  foundedYear: '2018',
  city: 'Formiga',
  state: 'Minas Gerais',
  stateAbbr: 'MG',
  addressLine1: 'Rua Silviano Brandão, 81 — Sala 119',
  addressLine2: 'Central Shopping · Centro, Formiga — MG',
  fullAddress:
    'Rua Silviano Brandão, 81, sala 119, Central Shopping — Centro, Formiga — MG',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Silviano+Brand%C3%A3o+81+Central+Shopping+Formiga+MG',
  linktreeUrl: 'https://linktr.ee/faineclinicaestetica',
  whatsappDisplay: APP_CONFIG.whatsappDisplay,
  whatsappNumber: APP_CONFIG.whatsappNumber,
  instagramHandle: APP_CONFIG.instagramHandle,
  instagramUrl: APP_CONFIG.instagramUrl,
  catalogNotice:
    'Valores conforme carta de serviços de outubro de 2026, sujeitos à confirmação.',
  specialConditions: [
    'Até 10% OFF na aquisição de pacotes',
    'Opções facilitadas de parcelamento',
  ],
  mediaAssets: {
    heroPoster: '/src/assets/images/hero_editorial_care_1796587799663.jpg',
    clinicRoom: '/assets/faine/pdf_00.jpg',
    manifestoPortrait:
      '/src/assets/images/facial_editorial_portrait_1796588972487.jpg',
    dustyRoseCurtain:
      '/src/assets/images/dusty_rose_curtain_bg_1796588971727.jpg',
    porcelainLinen:
      '/src/assets/images/porcelain_linen_texture_1796588971568.jpg',
    ivorySilk: '/src/assets/images/ivory_silk_backdrop_1796587801491.jpg',
    closingSilk:
      '/src/assets/images/cinematic_closing_ivory_1796588973800.jpg',
    wellnessSanctuary:
      '/src/assets/images/wellness_spa_sanctuary_1796587801970.jpg',
    botanicalStones:
      '/src/assets/images/botanical_spa_stones_1796588972522.jpg',
  },
} as const;

export const CLINIC_FAQ: FAQItem[] = [
  {
    id: 'agendamento',
    question: 'Como funciona o agendamento?',
    answer:
      'O atendimento na Faine é realizado exclusivamente com horário previamente agendado, garantindo tranquilidade, escuta individual e dedicação exclusiva durante toda a sessão.',
  },
  {
    id: 'avaliacao',
    question: 'É necessário passar por avaliação antes do procedimento?',
    answer:
      'Sim. Os procedimentos estéticos são precedidos por avaliação individualizada, considerando as características, o momento e os objetivos de cada pele e corpo.',
  },
  {
    id: 'pacotes',
    question: 'Os valores informados incluem pacotes ou condições especiais?',
    answer:
      'Os valores individuais apresentados seguem a carta de serviços de outubro de 2026. Para planos contínuos e pacotes personalizados, a clínica oferece até 10% OFF e opções facilitadas de parcelamento.',
  },
  {
    id: 'localizacao',
    question: 'Onde a clínica está localizada?',
    answer:
      'Estamos no Centro de Formiga — MG, na Rua Silviano Brandão, 81, sala 119, dentro do Central Shopping.',
  },
];
