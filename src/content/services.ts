export type ServiceCategoryId = 'rosto' | 'labios' | 'corpo' | 'bem-estar';

export interface ServiceItem {
  id: string;
  category: ServiceCategoryId;
  name: string;
  price: string;
  priceNote?: string;
  duration: string | null;
  summary: string;
  includedItems?: string[];
  imageUrl: string;
  imageAlt: string;
  isConceptualImage?: boolean;
}

export interface ServiceCategoryMeta {
  id: ServiceCategoryId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  heroImageUrl: string;
  heroImageAlt: string;
}

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: 'rosto',
    index: '01',
    title: 'Rosto',
    subtitle: 'Saúde cutânea e precisão facial',
    description:
      'Protocolos pensados para preservar textura, luminosidade e harmonia facial sem excessos, sempre precedidos de avaliação individual.',
    heroImageUrl: '/src/assets/images/facial_editorial_ritual_1796587800333.jpg',
    heroImageAlt:
      'Retrato editorial de cuidado facial com pele luminosa em luz natural suave',
  },
  {
    id: 'labios',
    index: '02',
    title: 'Lábios',
    subtitle: 'Hidratação, viço e naturalidade labial',
    description:
      'Cuidados dedicados à maciez, ao conforto e ao realce delicado da cor natural dos lábios.',
    heroImageUrl: '/src/assets/images/lip_rose_macro_1796588972954.jpg',
    heroImageAlt:
      'Macro editorial de lábios naturais hidratados em tonalidade rosada suave',
  },
  {
    id: 'corpo',
    index: '03',
    title: 'Corpo',
    subtitle: 'Toque manual, contorno e conforto',
    description:
      'Do acolhimento das terapias manuais às tecnologias corporais sob medida para a rotina e o bem-estar de cada pessoa.',
    heroImageUrl: '/src/assets/images/body_editorial_sculptural_1796587801648.jpg',
    heroImageAlt:
      'Composição editorial corporal com linho natural e óleo botânico de massagem',
  },
  {
    id: 'bem-estar',
    index: '04',
    title: 'Bem-estar',
    subtitle: 'Rituais sensoriais sem pressa',
    description:
      'Combinações exclusivas de estética facial, corporal e relaxamento para desacelerar o ritmo e cuidar de si por inteiro.',
    heroImageUrl: '/src/assets/images/wellness_spa_sanctuary_1796587801970.jpg',
    heroImageAlt:
      'Ambiente sereno de ritual spa com linho claro, chá e iluminação acolhedora',
  },
];

export const SERVICES: ServiceItem[] = [
  // 01 — ROSTO (11)
  {
    id: 'limpeza-de-pele-profunda',
    category: 'rosto',
    name: 'Limpeza de pele profunda',
    price: 'R$ 150,00',
    duration: '1h30min',
    summary:
      'Higienização completa, emoliência, extração cuidadosa e finalização calmante para devolver frescor, equilíbrio e maciez à pele.',
    imageUrl: '/assets/faine/pdf_02.jpg',
    imageAlt: 'Atendimento de limpeza de pele profunda sob lupa estética',
  },
  {
    id: 'peelings-de-tratamento',
    category: 'rosto',
    name: 'Peelings de tratamento',
    price: 'R$ 85,00',
    duration: '45min',
    summary:
      'Renovação celular controlada com ativos selecionados conforme avaliação para suavizar textura, tonalidade irregular e viço opaco.',
    imageUrl: '/assets/faine/pdf_flate_02.png',
    imageAlt: 'Aplicação suave de peeling renovador facial com pincel',
  },
  {
    id: 'hidratacao-facial',
    category: 'rosto',
    name: 'Hidratação facial',
    price: 'R$ 50,00',
    duration: '30min',
    summary:
      'Reposição imediata de água e conforto para peles sensibilizadas, secas ou expostas a variações climáticas.',
    imageUrl: '/assets/faine/pdf_flate_01.png',
    imageAlt: 'Massagem facial hidratante em luz quente acolhedora',
  },
  {
    id: 'revitalizacao-facial',
    category: 'rosto',
    name: 'Revitalização facial',
    price: 'R$ 80,00',
    duration: '45min',
    summary:
      'Protocolo nutritivo e energizante para recuperar luminosidade, maciez e aspecto descansado em sessões focadas.',
    imageUrl: '/src/assets/images/facial_editorial_portrait_1796588972487.jpg',
    imageAlt: 'Pele facial luminosa com textura natural em retrato editorial',
    isConceptualImage: true,
  },
  {
    id: 'botox-toxina-botulinica',
    category: 'rosto',
    name: 'Botox (toxina botulínica)',
    price: 'Sob consulta',
    priceNote: 'Variável conforme áreas avaliadas',
    duration: '1h',
    summary:
      'Aplicação precisa e planejada individualmente para suavizar linhas de expressão preservando a naturalidade do movimento facial.',
    imageUrl: '/assets/faine/pdf_03.jpg',
    imageAlt: 'Aplicação estética facial de alta precisão',
  },
  {
    id: 'peptideos-botulinicos',
    category: 'rosto',
    name: 'Peptídeos botulínicos',
    price: 'R$ 250,00',
    duration: '40min',
    summary:
      'Ativos biomiméticos voltados ao relaxamento suave das linhas superficiais e à melhora da firmeza e maciez cutânea.',
    imageUrl: '/assets/faine/pdf_flate_04.png',
    imageAlt: 'Procedimento facial com peptídeos biomiméticos de alta precisão',
  },
  {
    id: 'botox-regenerativo',
    category: 'rosto',
    name: 'Botox regenerativo',
    price: 'R$ 1.500,00',
    duration: '1h45min',
    summary:
      'Abordagem combinada orientada à suavização muscular e à qualidade global do tecido facial, definida em avaliação personalizada.',
    imageUrl: '/assets/faine/pdf_04.jpg',
    imageAlt: 'Atendimento facial regenerativo individualizado',
  },
  {
    id: 'microagulhamento',
    category: 'rosto',
    name: 'Microagulhamento',
    price: 'R$ 250,00',
    duration: '1h',
    summary:
      'Indução controlada de colágeno associada à permeação de ativos para refinamento de textura, poros e uniformidade da pele.',
    imageUrl: '/assets/faine/pdf_05.jpg',
    imageAlt: 'Atendimento facial com caneta de microagulhamento',
  },
  {
    id: 'radiofrequencia-facial',
    category: 'rosto',
    name: 'Radiofrequência facial',
    price: 'R$ 60,00',
    duration: '30min',
    summary:
      'Estímulo térmico confortável e não invasivo que favorece firmeza cutânea e contorno facial ao longo das sessões.',
    imageUrl: '/assets/faine/pdf_07.jpg',
    imageAlt: 'Aplicação confortável de radiofrequência facial',
  },
  {
    id: 'design-de-sobrancelhas',
    category: 'rosto',
    name: 'Design de sobrancelhas',
    price: 'R$ 30,00',
    duration: '30min',
    summary:
      'Mapeamento respeitoso à anatomia do rosto para equilibrar o olhar e valorizar o desenho natural dos fios.',
    imageUrl: '/assets/faine/pdf_06.jpg',
    imageAlt: 'Mapeamento cuidadoso para design de sobrancelhas',
  },
  {
    id: 'dermaplaning',
    category: 'rosto',
    name: 'Dermaplaning',
    price: 'R$ 90,00',
    duration: '45min',
    summary:
      'Esfoliação física delicada que remove células mortas e penugem superficial, deixando o toque aveludado e uniforme.',
    imageUrl: '/assets/faine/pdf_08.jpg',
    imageAlt: 'Sessão delicada de dermaplaning facial',
  },

  // 02 — LÁBIOS (3)
  {
    id: 'charming-lips',
    category: 'labios',
    name: 'Charming Lips',
    price: 'R$ 150,00',
    duration: '30min',
    summary:
      'Hidratação e revitalização labial que suaviza ressecamento e realça o viço natural com conforto imediato.',
    imageUrl: '/assets/faine/pdf_09.jpg',
    imageAlt: 'Cuidado revitalizante Charming Lips nos lábios',
  },
  {
    id: 'lovely-lips',
    category: 'labios',
    name: 'Lovely Lips',
    price: 'R$ 150,00',
    duration: '30min',
    summary:
      'Protocolo de hidratação profunda e renovação suave dos lábios para devolução de maciez e acabamento sedoso.',
    imageUrl: '/src/assets/images/lip_rose_macro_1796588972954.jpg',
    imageAlt: 'Lábios macios com tonalidade natural em retrato macro',
    isConceptualImage: true,
  },
  {
    id: 'cherry-lips',
    category: 'labios',
    name: 'Cherry Lips',
    price: 'R$ 350,00',
    duration: '1h',
    summary:
      'Realce delicado da cor e definição natural dos lábios com tonalidade saudável e resultado harmônico, conforme avaliação individual.',
    imageUrl: '/assets/faine/pdf_flate_06.png',
    imageAlt: 'Procedimento labial Cherry Lips de precisão delicada',
  },

  // 03 — CORPO (5)
  {
    id: 'terapias-manuais',
    category: 'corpo',
    name: 'Terapias manuais',
    price: 'R$ 80,00',
    duration: '55min',
    summary:
      'Escolha entre drenagem linfática, massagem modeladora, massagem relaxante ou massagem com pedras quentes conforme a necessidade do dia.',
    includedItems: [
      'Drenagem linfática',
      'Massagem modeladora',
      'Massagem relaxante',
      'Massagem com pedras quentes',
    ],
    imageUrl: '/assets/faine/pdf_13.jpg',
    imageAlt: 'Terapia manual corporal relaxante em maca aquecida',
  },
  {
    id: 'ventosaterapia',
    category: 'corpo',
    name: 'Ventosaterapia',
    price: 'R$ 40,00',
    duration: '15min',
    summary:
      'Aplicação localizada com ventosas voltada ao alívio de tensões musculares pontuais e sensação de leveza corporal.',
    imageUrl: '/assets/faine/pdf_12.jpg',
    imageAlt: 'Aplicação localizada de ventosaterapia nas costas',
  },
  {
    id: 'esfoliacao-corporal',
    category: 'corpo',
    name: 'Esfoliação corporal',
    price: 'R$ 45,00',
    duration: '25min',
    summary:
      'Renovação suave da superfície da pele com ativos esfoliantes para toque uniforme, maciez e melhor absorção hidratante.',
    imageUrl: '/assets/faine/pdf_14.jpg',
    imageAlt: 'Esfoliação corporal com toque suave e flores brancas',
  },
  {
    id: 'depilacao-a-laser',
    category: 'corpo',
    name: 'Depilação a laser',
    price: 'Pacotes a partir de R$ 240,00',
    priceNote: 'Light Sheer · Descontos progressivos para 2 ou mais regiões',
    duration: null,
    summary:
      'Realizada com tecnologia Light Sheer em sessões planejadas por região, com condições progressivas ao associar duas ou mais áreas.',
    imageUrl: '/assets/faine/pdf_15.jpg',
    imageAlt: 'Sessão de depilação a laser com ponteira Light Sheer',
  },
  {
    id: 'gordura-celulite-flacidez',
    category: 'corpo',
    name: 'Tratamentos para gordura localizada, celulite e flacidez',
    price: 'Pacotes a partir de R$ 495,00',
    priceNote: 'Plano definido após avaliação corporal individual',
    duration: null,
    summary:
      'Associação personalizada de endermologia, ultracavitação, radiofrequência, criolipólise e hidrolipoclasia conforme avaliação.',
    includedItems: [
      'Endermologia',
      'Ultracavitação',
      'Radiofrequência',
      'Criolipólise',
      'Hidrolipoclasia',
    ],
    imageUrl: '/assets/faine/pdf_16.jpg',
    imageAlt: 'Tratamento estético corporal personalizado',
  },

  // 04 — BEM-ESTAR (6 — each with its own distinct visual composition!)
  {
    id: 'hidra-relax',
    category: 'bem-estar',
    name: 'Hidra Relax',
    price: 'R$ 130,00',
    duration: '1h30min',
    summary:
      'Encontro sereno entre hidratação facial e massagem relaxante para recompor o fôlego e devolver conforto à pele.',
    includedItems: ['Hidratação facial', 'Massagem relaxante'],
    imageUrl: '/assets/faine/pdf_flate_01.png',
    imageAlt: 'Cuidado facial hidratante com iluminação acolhedora no ritual Hidra Relax',
  },
  {
    id: 'basic-spa',
    category: 'bem-estar',
    name: 'Basic Spa',
    price: 'R$ 165,00',
    duration: '1h45min',
    summary:
      'Ritual de pausa essencial que une cuidado facial hidratante, massagem relaxante e acolhimento completo para os pés.',
    includedItems: ['Hidratação facial', 'Massagem relaxante', 'Spa dos pés'],
    imageUrl: '/src/assets/images/botanical_spa_stones_1796588972522.jpg',
    imageAlt: 'Pedras aquecidas, infusão botânica e toalhas em composição sensorial Basic Spa',
    isConceptualImage: true,
  },
  {
    id: 'golden-hour',
    category: 'bem-estar',
    name: 'Golden Hour',
    price: 'R$ 195,00',
    duration: '1h30min',
    summary:
      'Experiência sensorial de luz suave combinando renovação facial fotoativada, cuidado capilar e massagem relaxante integral.',
    includedItems: [
      'Peeling renovador fotoativado',
      'Alta frequência capilar',
      'Massagem relaxante em corpo, mãos e pés',
    ],
    imageUrl: '/assets/faine/pdf_00.jpg',
    imageAlt: 'Sala da Faine com iluminação âmbar acolhedora do ritual Golden Hour',
  },
  {
    id: 'mini-spa',
    category: 'bem-estar',
    name: 'Mini Spa',
    price: 'R$ 265,00',
    duration: '2h45min',
    summary:
      'Cuidado facial completo com limpeza de pele profunda e dois peelings inclusos, seguido de massagem relaxante e spa dos pés.',
    includedItems: [
      'Limpeza de pele profunda com 2 peelings inclusos',
      'Massagem relaxante',
      'Spa dos pés',
    ],
    imageUrl: '/src/assets/images/body_editorial_sculptural_1796587801648.jpg',
    imageAlt: 'Composição tranquila de bem-estar em linho natural para o ritual Mini Spa',
    isConceptualImage: true,
  },
  {
    id: 'spa-day',
    category: 'bem-estar',
    name: 'Spa Day',
    price: 'R$ 310,00',
    duration: '3h15min',
    summary:
      'Imersão prolongada em cuidado facial e corporal sem pressa, reunindo renovação cutânea, esfoliação, massagem e spa dos pés.',
    includedItems: [
      'Limpeza de pele profunda com 2 peelings inclusos',
      'Massagem relaxante',
      'Esfoliação corporal',
      'Spa dos pés',
    ],
    imageUrl: '/src/assets/images/wellness_spa_sanctuary_1796587801970.jpg',
    imageAlt: 'Ambiente conceitual de Spa Day com cama de linho e luz dourada',
    isConceptualImage: true,
  },
  {
    id: 'glow-up',
    category: 'bem-estar',
    name: 'Glow Up',
    price: 'R$ 335,00',
    duration: '3h',
    summary:
      'Sequência completa da cabeça aos pés para renovar viço facial, definição do olhar, hidratação labial, leveza corporal e maciez da pele.',
    includedItems: [
      'Alta frequência capilar',
      'Design de sobrancelhas',
      'Hidratação facial',
      'Charming Lips',
      'Drenagem linfática',
      'Esfoliação corporal',
    ],
    imageUrl: '/assets/faine/pdf_flate_08.png',
    imageAlt: 'Aplicação de alta frequência na Faine Clínica de Estética durante ritual completo',
  },
];

export const WELLNESS_RITUALS = SERVICES.filter(
  (service) => service.category === 'bem-estar'
);
