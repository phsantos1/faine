export interface ProfessionalProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  experienceNote: string;
  photoUrl: string;
  photoAlt: string;
  photoCaption: string;
  secondaryPhotoUrl: string;
  secondaryPhotoAlt: string;
  bio: string;
}

export interface AuthenticGalleryMoment {
  id: string;
  category: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  sourceNote: string;
  aspectClass: string;
}

export const TEAM_MEDIA = {
  sharedStudioPortraitUrl: '/assets/faine/pdf_17.jpg',
  sharedStudioPortraitAlt:
    'Patrícia de Oliveira Ramos à esquerda e Kristiane Guimarães à direita na Faine Clínica de Estética em Formiga, MG',
  linktreePortraitUrl: '/assets/faine/linktree_avatar.jpg',
  linktreePortraitAlt:
    'Retrato oficial de Patrícia de Oliveira Ramos e Kristiane Guimarães publicado no perfil oficial da Faine Clínica de Estética',
} as const;

export const PROFESSIONALS: ProfessionalProfile[] = [
  {
    id: 'kristiane',
    name: 'Kristiane Guimarães',
    role: 'Fisioterapeuta Dermatofuncional',
    credentials: 'Graduada pela UNIFOR-MG · CREFITO 214689-F',
    experienceNote: 'Atuação em dermatofuncional desde 2015',
    photoUrl: '/assets/faine/pdf_flate_07.png',
    photoAlt:
      'Kristiane Guimarães em atendimento facial com pincel na Faine Clínica de Estética',
    photoCaption: 'Kristiane Guimarães · Atendimento facial na Faine',
    secondaryPhotoUrl: '/assets/faine/pdf_01.jpg',
    secondaryPhotoAlt:
      'Kristiane Guimarães conduzindo protocolo facial em ambiente reservado',
    bio: 'Conduz cada avaliação com olhar técnico e delicado sobre a fisiologia da pele e do tecido, unindo segurança clínica e naturalidade em protocolos faciais e corporais.',
  },
  {
    id: 'patricia',
    name: 'Patrícia de Oliveira Ramos',
    role: 'Esteticista e Cosmetóloga',
    credentials: 'Graduada em Estética pela UNIFOR-MG',
    experienceNote: 'Atuação na área estética desde 2017',
    photoUrl: '/assets/faine/pdf_11.jpg',
    photoAlt:
      'Patrícia de Oliveira Ramos realizando terapia corporal manual em sala da Faine Clínica de Estética',
    photoCaption: 'Patrícia de Oliveira Ramos · Terapia manual na Faine',
    secondaryPhotoUrl: '/assets/faine/pdf_flate_08.png',
    secondaryPhotoAlt:
      'Patrícia de Oliveira Ramos conduzindo alta frequência em atendimento estético',
    bio: 'Dedica-se ao cuidado manual, à renovação cutânea e aos rituais de bem-estar com presença acolhedora, precisão técnica e respeito absoluto ao tempo de cada paciente.',
  },
];

export const AUTHENTIC_CLINIC_GALLERY: AuthenticGalleryMoment[] = [
  {
    id: 'equipe-oficial',
    category: 'Equipe · Desde 2018',
    title: 'Patrícia e Kristiane à frente da clínica',
    imageUrl: '/assets/faine/linktree_avatar.jpg',
    imageAlt:
      'Foto oficial de Patrícia de Oliveira Ramos e Kristiane Guimarães publicada no Linktree oficial da Faine',
    sourceNote: 'Perfil oficial @faineclinicaestetica / Linktree',
    aspectClass: 'aspect-square',
  },
  {
    id: 'protocolo-facial-mascara',
    category: 'Cuidado facial',
    title: 'Aplicação delicada com escuta individual',
    imageUrl: '/assets/faine/pdf_flate_07.png',
    imageAlt:
      'Kristiane Guimarães aplicando máscara facial com pincel na sala da Faine',
    sourceNote: 'Registro oficial Carta de Serviços Faine',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ambiente-iluminado',
    category: 'Bastidores · Central Shopping',
    title: 'Luz suave na sala de atendimento',
    imageUrl: '/assets/faine/pdf_00.jpg',
    imageAlt:
      'Sala reservada da Faine Clínica de Estética com iluminação âmbar acolhedora',
    sourceNote: 'Carta de Serviços Faine · Capa oficial',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'atendimento-kristiane-pb',
    category: 'Precisão dermatofuncional',
    title: 'Concentração e cuidado em cada detalhe',
    imageUrl: '/assets/faine/pdf_flate_05.png',
    imageAlt:
      'Kristiane Guimarães em procedimento facial de precisão em preto e branco',
    sourceNote: 'Registro oficial Carta de Serviços Faine',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'terapia-patricia-pb',
    category: 'Terapia corporal',
    title: 'Toque manual atento e sem pressa',
    imageUrl: '/assets/faine/pdf_11.jpg',
    imageAlt:
      'Patrícia de Oliveira Ramos realizando massagem manual em sala da Faine',
    sourceNote: 'Registro oficial Carta de Serviços Faine',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'alta-frequencia',
    category: 'Ritual capilar e facial',
    title: 'Alta frequência e acolhimento conjunto',
    imageUrl: '/assets/faine/pdf_flate_08.png',
    imageAlt:
      'Patrícia de Oliveira Ramos realizando aplicação de alta frequência durante ritual',
    sourceNote: 'Registro oficial Carta de Serviços Faine',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'acolhimento-paciente',
    category: 'Experiência Faine',
    title: 'Leveza durante o atendimento estético',
    imageUrl: '/assets/faine/pdf_flate_03.png',
    imageAlt:
      'Paciente sorridente em atendimento facial acolhedor com toalha macia',
    sourceNote: 'Registro oficial Carta de Serviços Faine',
    aspectClass: 'aspect-[4/3]',
  },
];
