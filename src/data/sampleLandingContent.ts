import type { LandingContent } from '@/types/content'

export const sampleLandingContent: LandingContent = {
  hero: {
    eyebrow: 'Beyond the Page',
    title: 'Libros digitales y experiencias inmersivas para mentes brillantes.',
    subtitle:
      'Brighttale conecta a lectores, familias y profesionales con contenido curado que inspira curiosidad y crecimiento.',
    primaryCta: {
      label: 'Explorar catálogo',
      url: '#destacados',
    },
    secondaryCta: {
      label: 'Conoce nuestra historia',
      url: '#categorias',
    },
    backgroundVideo: 'https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4',
  },
  categories: [
    {
      id: 'kids',
      name: 'Historias para niños',
      description:
        'Narrativas interactivas, audiolibros ilustrados y contenido bilingüe que enciende la imaginación de los más pequeños.',
      audience: 'Familias, escuelas, bibliotecas',
    },
    {
      id: 'growth',
      name: 'Crecimiento personal',
      description:
        'Guías prácticas, mindfulness y productividad respaldados por expertos para líderes y equipos en evolución.',
      audience: 'Profesionales, coaches, departamentos L&D',
    },
    {
      id: 'courses',
      name: 'Cursos & talleres',
      description:
        'Programas on-demand y cohortes en vivo que transforman ideas en habilidades aplicables desde el primer día.',
      audience: 'Empresas, emprendedores, educadores',
    },
  ],
  featured: [
    {
      id: 'starseed-journal',
      title: 'Starseed Journal',
      categoryId: 'kids',
      format: 'ebook',
      summary:
        'Un viaje cósmico ilustrado que enseña ciencia y emociones a través de actividades guiadas y narración inmersiva.',
      coverImage:
        'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=660&q=80',
      authors: ['Lucía Bright'],
      ageRange: '6 - 10 años',
      externalLinks: [
        { label: 'Amazon', url: 'https://amazon.com' },
        { label: 'Apple Books', url: 'https://apple.com/apple-books' },
      ],
    },
    {
      id: 'mindful-leadership-lab',
      title: 'Mindful Leadership Lab',
      categoryId: 'growth',
      format: 'course',
      summary:
        'Un laboratorio de 6 semanas que combina neurociencia y liderazgo consciente con plantillas accionables.',
      coverImage:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=660&q=80',
      authors: ['Dr. Mateo Salcedo'],
      duration: '6 semanas',
      externalLinks: [
        { label: 'Coursera', url: 'https://coursera.org' },
        { label: 'Udemy', url: 'https://udemy.com' },
      ],
    },
    {
      id: 'designing-rituals',
      title: 'Designing Rituals',
      categoryId: 'growth',
      format: 'ebook',
      summary:
        'Libro interactivo con casos y worksheets para crear hábitos significativos en equipos y organizaciones.',
      coverImage:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=660&q=80',
      authors: ['Brighttale Studio'],
      externalLinks: [
        { label: 'Amazon', url: 'https://amazon.com' },
        { label: 'Kobo', url: 'https://www.kobo.com' },
      ],
    },
    {
      id: 'storytellers-lab',
      title: 'Storytellers Lab',
      categoryId: 'courses',
      format: 'course',
      summary:
        'Workshop modular que enseña técnicas narrativas para marketing y educación, con plantillas editables.',
      coverImage:
        'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=660&q=80',
      authors: ['Caro Villalobos'],
      duration: '3 módulos',
      externalLinks: [
        { label: 'Brighttale Academy', url: 'https://brighttale.store' },
      ],
    },
  ],
  testimonials: [
    {
      id: 'testimony-1',
      quote:
        'Brighttale nos ayudó a transformar la capacitación interna en una experiencia narrativa que nuestros líderes aman.',
      customer: 'María Ávila',
      title: 'Chief Learning Officer, Horizonte Labs',
    },
    {
      id: 'testimony-2',
      quote:
        'Nuestros estudiantes se sumergen en historias interactivas que conectan emociones y ciencia. Es un nuevo estándar.',
      customer: 'Santiago Paredes',
      title: 'Director Académico, Colegios Aurora',
    },
    {
      id: 'testimony-3',
      quote:
        'Los recursos de crecimiento personal tienen una curaduría impecable. Cada lanzamiento viene con herramientas aplicables.',
      customer: 'Laura Bianchi',
      title: 'Coach Ejecutiva, Elevate Consulting',
    },
  ],
  partners: [
    {
      id: 'amazon',
      name: 'Amazon Kindle',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg',
      url: 'https://amazon.com',
    },
    {
      id: 'apple-books',
      name: 'Apple Books',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Apple_Books_%28icon%29.png',
      url: 'https://apple.com/apple-books',
    },
    {
      id: 'audible',
      name: 'Audible',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Audible_logo.svg',
      url: 'https://audible.com',
    },
    {
      id: 'udemy',
      name: 'Udemy',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Udemy_logo.svg',
      url: 'https://udemy.com',
    },
  ],
  cta: {
    eyebrow: 'Impulsa tu catálogo',
    title: '¿Listo para lanzar la próxima historia que conquiste a tu audiencia?',
    description:
      'Creamos estrategias de publicación y experiencias digitales a medida. Agenda una consultoría con nuestro equipo editorial para construir tu próximo lanzamiento.',
    primaryCta: {
      label: 'Agenda una demo',
      url: 'mailto:hola@brighttale.store',
    },
    secondaryCta: {
      label: 'Calendario ejecutivo',
      url: 'https://cal.com',
    },
    services: [
      'Producción editorial end-to-end',
      'Adaptación a formatos interactivos',
      'Estrategias de lanzamiento multi-plataforma',
      'Gestión de derechos y analítica',
    ],
  },
}

