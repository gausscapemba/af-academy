export type Course = {
  title: string
  slug: string
  area: string
  duration: string
  modality: string
  price: string
  image: string
  imagePosition?: string
  description: string
  bullets?: string[]
  location?: string
  audience?: string
  additionalContact?: string
}

export const courses: Course[] = [
  {
    title: 'Curso de Informática',
    slug: 'curso-de-informatica',
    area: 'Informática',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/informatica.jpg',
    description: 'Aprenda a usar as ferramentas essenciais para o ambiente académico e profissional: computador, ficheiros e pastas, Microsoft Word, Excel, PowerPoint, Internet e correio eletrónico.',
    bullets: ['Organização de ficheiros e pastas', 'Microsoft Word, Excel e PowerPoint', 'Internet e correio eletrónico']
  },
  {
    title: 'Formação Executiva em Compliance e Governança Corporativa',
    slug: 'formacao-executiva-em-compliance-e-governanca-corporativa',
    area: 'Gestão e Compliance',
    duration: 'A confirmar com a equipa',
    modality: 'Online ou presencial',
    price: '150 000 Kz',
    image: '/images/courses/compliance.jpg',
    description: '1.ª edição. Formação em Compliance, Governança Corporativa, Gestão de Riscos e Ética Empresarial.',
    audience: 'Gestores, diretores e profissionais de diferentes áreas.',
    location: 'Talatona, junto ao Shopping Talatona',
    additionalContact: '935 451 932'
  },
  {
    title: 'Assistente Administrativo',
    slug: 'assistente-administrativo',
    area: 'Administração e Gestão',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/administracao.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Atendimento ao Público',
    slug: 'atendimento-ao-publico',
    area: 'Administração e Gestão',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/atendimento.jpg',
    imagePosition: 'center 40%',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Gestão de Recursos Humanos',
    slug: 'gestao-de-recursos-humanos',
    area: 'Administração e Gestão',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/recursos-humanos.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Gestão Financeira',
    slug: 'gestao-financeira',
    area: 'Administração e Gestão',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/gestao-financeira.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'AutoCAD',
    slug: 'autocad',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/autocad.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Construção Civil',
    slug: 'construcao-civil',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/construcao-civil.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Energia Solar',
    slug: 'energia-solar',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/energia-solar.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Informática na Nuvem',
    slug: 'informatica-na-nuvem',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/informatica-nuvem.jpg',
    imagePosition: 'center 44%',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Inteligência Artificial e Machine Learning',
    slug: 'inteligencia-artificial-e-machine-learning',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/ia-machine-learning.webp',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Mecânica Industrial',
    slug: 'mecanica-industrial',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/mecanica-industrial.webp',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  },
  {
    title: 'Soldadura Industrial',
    slug: 'soldadura-industrial',
    area: 'Tecnologia e Indústria',
    duration: 'A confirmar com a equipa',
    modality: 'A confirmar com a equipa',
    price: 'A confirmar com a equipa',
    image: '/images/courses/soldadura-industrial.jpg',
    description: 'Consulte a equipa para conhecer os objetivos, conteúdos programáticos e próximas turmas desta formação.'
  }
]

export const courseAreas = [
  'Administração e Gestão',
  'Gestão e Compliance',
  'Informática',
  'Tecnologia e Indústria'
]
