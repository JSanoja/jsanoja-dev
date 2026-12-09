export type Lang = 'en' | 'es';

export interface Link {
  label: string;
  href: string;
}

export interface Highlight {
  figure: string;
  caption: string;
  title: string;
  body: string;
  stack: string;
}

export interface Job {
  company: string;
  role: string;
  period: string;
  place: string;
  context: string;
  points: string[];
  stack: string;
}

export interface SideProject {
  name: string;
  href: string;
  body: string;
  stack: string;
}

export interface SiteContent {
  lang: Lang;
  meta: { title: string; description: string };
  nav: { switchLabel: string; switchHref: string; switchHreflang: Lang };
  hero: {
    name: string;
    role: string;
    intro: string;
    location: string;
    photoAlt: string;
    primary: Link;
    secondary: Link;
  };
  highlightsTitle: string;
  highlights: Highlight[];
  experienceTitle: string;
  jobs: Job[];
  skillsTitle: string;
  skills: { group: string; items: string }[];
  projectsTitle: string;
  projectsIntro: string;
  projects: SideProject[];
  educationTitle: string;
  education: { title: string; place: string; years: string }[];
  languagesTitle: string;
  languages: string[];
  contact: { title: string; body: string; links: Link[] };
  footer: string;
}

const LINKEDIN = 'https://www.linkedin.com/in/jsanoja/';
const GITHUB = 'https://github.com/JSanoja';

export const CONTENT: Record<Lang, SiteContent> = {
  en: {
    lang: 'en',
    meta: {
      title: 'Juan Sanoja – Senior Software Engineer',
      description:
        'Senior Software Engineer and former Tech Lead in Buenos Aires. Backend and architecture for fintech and geospatial platforms: Java, Spring Boot, Node.js, AWS.',
    },
    nav: { switchLabel: 'Leer en español', switchHref: '/es', switchHreflang: 'es' },
    hero: {
      name: 'Juan Sanoja',
      role: 'Senior Software Engineer',
      intro:
        'I design and build backend platforms for fintech and geospatial products. 15+ years shipping software end to end, 4+ of them as Tech Lead.',
      location: 'Buenos Aires, Argentina. Working remotely, open to relocation.',
      photoAlt: 'Portrait of Juan Sanoja',
      primary: { label: 'Contact me on LinkedIn', href: LINKEDIN },
      secondary: { label: 'See my code on GitHub', href: GITHUB },
    },
    highlightsTitle: 'Things I have built',
    highlights: [
      {
        figure: '300K+',
        caption: 'debts evaluated every day',
        title: 'Automated collections for Ueno Bank',
        body: "Built from scratch with my team the collections platform of Paraguay's largest digital bank (2M+ customers): a daily mass-collection engine, nightly auto-debits against the core banking system and payment-network integrations.",
        stack: 'Java, Spring Boot, AWS Scheduler, SQS, SNS, Redis',
      },
      {
        figure: 'SAOCOM',
        caption: "Argentina's radar satellite mission",
        title: 'Mission software for CONAE',
        body: "Designed the architecture and chose the stack for software of SAOCOM, the radar satellite constellation of Argentina's space agency, under the ECSS aerospace standard.",
        stack: 'Angular, Python',
      },
      {
        figure: 'UNICEF',
        caption: 'flagship deployment in Guinea',
        title: 'Geo.Platform, a web GIS',
        body: "Led the from-scratch development of SpaceSUR's GIS platform, shipped as installable Linux packages. Also deployed at Argentina's National Weather Service and fire departments.",
        stack: 'Python, Django, React, PostGIS',
      },
    ],
    experienceTitle: 'Experience',
    jobs: [
      {
        company: 'ITTI Digital',
        role: 'Senior Software Engineer',
        period: 'Dec 2023 – Dec 2026',
        place: 'Remote, Paraguay',
        context: "Technology partner that built and ran the platforms of Ueno Bank, Paraguay's largest digital bank.",
        points: [
          'Collections team: shared the technical leadership with another senior engineer in a team without a formal Tech Lead.',
          'Built the mass-collection engine: a daily batch that evaluates 300K+ debts and collects according to each customer’s balance and activity.',
          'Delivered automatic debits in the core banking nightly close, payment-network integrations (Wepa) and the in-app loan restructuring flow.',
          'Loans team: technical reference for Node.js, Kong and the BFF layer; built microservices integrated with the Oracle core banking system.',
          'Adopted an AI-assisted, spec-driven workflow (Spec Kit) with shared golden rules and context for new products.',
        ],
        stack: 'Java, Spring Boot, Kotlin, Node.js, TypeScript, Kong, AWS, Oracle, Redis, New Relic, SonarQube',
      },
      {
        company: 'SpaceSUR',
        role: 'Tech Lead',
        period: 'Feb 2019 – Dec 2023',
        place: 'Buenos Aires, Argentina',
        context: 'Space and geospatial software: Earth observation, GIS and early-warning systems. Promoted from Senior Software Engineer in Aug 2019.',
        points: [
          'Led a team of four engineers (frontend, backend, DevOps) together with the Engineering Manager and Product Manager.',
          'Led Geo.Platform, designed the SAOCOM software architecture and built a geospatial intelligence platform for SINAGIR, the national risk management system.',
          'Defined the CI/CD processes, runners and on-premise infrastructure of the team.',
        ],
        stack: 'Python, Django, Node.js, React, Angular, Luciad, PostgreSQL, PostGIS, Linux',
      },
      {
        company: 'Dos al Cubo',
        role: 'Senior Full-Stack Developer',
        period: 'Oct 2017 – Feb 2019',
        place: 'Buenos Aires, Argentina',
        context: 'Thinkindot, a CMS for high-traffic content portals.',
        points: [
          'Owned the architecture of Thinkindot 4: componentization, micro apps and shared libraries.',
          'Front-end consultant for teams in Argentina and abroad. The new version reached ISO certification and improved performance and UX for clients.',
        ],
        stack: 'Angular, AngularJS, React, Node.js, TypeScript, Express, PHP, Symfony',
      },
      {
        company: 'Freelance',
        role: 'Full-Stack Developer',
        period: '2011 – 2017',
        place: 'Venezuela and Argentina',
        context: 'Web products for agencies, remote teams and entrepreneurs.',
        points: [],
        stack: '',
      },
    ],
    skillsTitle: 'What I work with',
    skills: [
      { group: 'Leadership', items: 'Technical leadership, architecture and system design, mentoring, Scrum' },
      { group: 'Backend', items: 'Java, Spring Boot, Kotlin, Node.js, TypeScript, NestJS, Express, Python, Django' },
      { group: 'Architecture', items: 'Microservices, BFF, Kong API Gateway, REST, batch processing, core banking integration' },
      { group: 'Cloud and DevOps', items: 'AWS (Lambda, Scheduler, SQS, SNS, S3, DocumentDB, ElastiCache), CI/CD, Docker, Linux' },
      { group: 'Data', items: 'Oracle, PostgreSQL, PostGIS, MongoDB, Redis, MySQL' },
      { group: 'Frontend', items: 'Angular, React, Next.js, Flutter' },
      { group: 'AI', items: 'AI-assisted development with agents, Spec-Driven Development (Spec Kit)' },
    ],
    projectsTitle: 'Side projects',
    projectsIntro: 'Most of my work lives in private company repositories. These are mine, in public.',
    projects: [
      {
        name: 'S-HUB',
        href: 'https://github.com/JSanoja/s-media-hub',
        body: 'Self-hosted media hub: an API streams a home movie library over the LAN to an Android TV app with a native player.',
        stack: 'Node.js, Express, SQLite, Preact, Kotlin',
      },
      {
        name: 'Robotic arm emulator',
        href: 'https://github.com/JSanoja/ujap-emulador-brazo',
        body: 'Programmable 3D emulator of a five-axis robotic arm, for my postgraduate thesis. Runs as a PWA and on Android.',
        stack: 'TypeScript, Babylon.js, Vite, Capacitor',
      },
      {
        name: 'Minesweeper',
        href: 'https://github.com/JSanoja/clasic-games',
        body: 'My take on the classic game, containerized with Docker.',
        stack: 'Angular, Docker',
      },
    ],
    educationTitle: 'Education',
    education: [
      { title: 'Computer Electronics Engineer', place: 'Universidad Yacambú, Venezuela', years: '2003 – 2008' },
      {
        title: 'Postgraduate specialization in Industrial Automation',
        place: 'Universidad José Antonio Páez, Venezuela',
        years: '2011 – 2014, thesis in progress',
      },
    ],
    languagesTitle: 'Languages',
    languages: ['Spanish, native', 'English, B2 (conversational)'],
    contact: {
      title: 'Let’s talk',
      body: 'I’m looking for Senior Software Engineer roles (backend or full stack), remote from Argentina or with relocation. The fastest way to reach me is LinkedIn.',
      links: [
        { label: 'LinkedIn', href: LINKEDIN },
        { label: 'GitHub', href: GITHUB },
      ],
    },
    footer: 'Built with Angular and deployed on Firebase.',
  },

  es: {
    lang: 'es',
    meta: {
      title: 'Juan Sanoja – Tech Lead y Senior Software Engineer',
      description:
        'Tech Lead y Senior Software Engineer en Buenos Aires. Backend y arquitectura para plataformas fintech y geoespaciales: Java, Spring Boot, Node.js, AWS.',
    },
    nav: { switchLabel: 'Read in English', switchHref: '/', switchHreflang: 'en' },
    hero: {
      name: 'Juan Sanoja',
      role: 'Tech Lead y Senior Software Engineer',
      intro:
        'Diseño y construyo plataformas backend para productos fintech y geoespaciales. Más de 15 años llevando software de punta a punta, más de 4 como Tech Lead.',
      location: 'Buenos Aires, Argentina. Trabajo remoto, abierto a reubicación.',
      photoAlt: 'Retrato de Juan Sanoja',
      primary: { label: 'Escribime por LinkedIn', href: LINKEDIN },
      secondary: { label: 'Ver mi código en GitHub', href: GITHUB },
    },
    highlightsTitle: 'Lo que construí',
    highlights: [
      {
        figure: '+300.000',
        caption: 'deudas evaluadas cada día',
        title: 'Cobro automático para ueno bank',
        body: 'Construí desde cero, con mi equipo, la plataforma de cobros del banco digital más grande de Paraguay (+2 M de clientes): un motor de cobro masivo diario, débitos automáticos en el cierre nocturno del core bancario e integraciones con redes de cobranza.',
        stack: 'Java, Spring Boot, AWS Scheduler, SQS, SNS, Redis',
      },
      {
        figure: 'SAOCOM',
        caption: 'la misión satelital radar de Argentina',
        title: 'Software de misión para la CONAE',
        body: 'Diseñé la arquitectura y definí el stack de software de SAOCOM, la constelación de satélites radar de la agencia espacial argentina, bajo el estándar aeroespacial ECSS.',
        stack: 'Angular, Python',
      },
      {
        figure: 'UNICEF',
        caption: 'implementación principal en Guinea',
        title: 'Geo.Platform, un GIS web',
        body: 'Lideré desde cero la plataforma GIS de SpaceSUR, distribuida como paquetes instalables de Linux. También se implementó en el Servicio Meteorológico Nacional y en cuarteles de bomberos.',
        stack: 'Python, Django, React, PostGIS',
      },
    ],
    experienceTitle: 'Experiencia',
    jobs: [
      {
        company: 'ITTI Digital',
        role: 'Senior Software Engineer',
        period: 'dic. 2023 – dic. 2026',
        place: 'Remoto, Paraguay',
        context: 'Empresa de tecnología que construía y operaba las plataformas de ueno bank, el banco digital más grande de Paraguay.',
        points: [
          'Equipo de Cobros: compartí el liderazgo técnico con otro senior en un equipo sin Tech Lead formal.',
          'Construí el motor de cobro masivo: un proceso batch diario que evalúa más de 300.000 deudas y cobra según el saldo y los movimientos de cada cliente.',
          'Entregué los débitos automáticos en el cierre nocturno del core bancario, integraciones con redes de cobranza (Wepa) y el flujo de reestructuración de préstamos en la app.',
          'Equipo de Préstamos: referente técnico en Node.js, Kong y la capa BFF; desarrollé microservicios integrados con el core bancario Oracle.',
          'Adoptamos un flujo de desarrollo asistido por IA y guiado por especificaciones (Spec Kit), con golden rules y contexto compartido para productos nuevos.',
        ],
        stack: 'Java, Spring Boot, Kotlin, Node.js, TypeScript, Kong, AWS, Oracle, Redis, New Relic, SonarQube',
      },
      {
        company: 'SpaceSUR',
        role: 'Tech Lead',
        period: 'feb. 2019 – dic. 2023',
        place: 'Buenos Aires, Argentina',
        context: 'Software espacial y geoespacial: observación de la Tierra, GIS y sistemas de alerta temprana. Ascendido desde Senior Software Engineer en agosto de 2019.',
        points: [
          'Lideré un equipo de cuatro ingenieros (frontend, backend, DevOps) junto al Engineering Manager y el Product Manager.',
          'Lideré Geo.Platform, diseñé la arquitectura del software de SAOCOM y construí una plataforma de inteligencia geoespacial para el SINAGIR, el sistema nacional de gestión de riesgos.',
          'Definí los procesos de CI/CD, los runners y la infraestructura on-premise del equipo.',
        ],
        stack: 'Python, Django, Node.js, React, Angular, Luciad, PostgreSQL, PostGIS, Linux',
      },
      {
        company: 'Dos al Cubo',
        role: 'Senior Full-Stack Developer',
        period: 'oct. 2017 – feb. 2019',
        place: 'Buenos Aires, Argentina',
        context: 'Thinkindot, un CMS para portales de contenido de alto tráfico.',
        points: [
          'Responsable de la arquitectura de Thinkindot 4: componentización, micro apps y librerías compartidas.',
          'Consultor frontend para equipos de Argentina y del exterior. La nueva versión obtuvo la certificación ISO y mejoró la performance y la UX de los clientes.',
        ],
        stack: 'Angular, AngularJS, React, Node.js, TypeScript, Express, PHP, Symfony',
      },
      {
        company: 'Freelance',
        role: 'Full-Stack Developer',
        period: '2011 – 2017',
        place: 'Venezuela y Argentina',
        context: 'Productos web para agencias, equipos remotos y emprendedores.',
        points: [],
        stack: '',
      },
    ],
    skillsTitle: 'Con qué trabajo',
    skills: [
      { group: 'Liderazgo', items: 'Liderazgo técnico, arquitectura y diseño de sistemas, mentoring, Scrum' },
      { group: 'Backend', items: 'Java, Spring Boot, Kotlin, Node.js, TypeScript, NestJS, Express, Python, Django' },
      { group: 'Arquitectura', items: 'Microservicios, BFF, Kong API Gateway, REST, procesos batch, integración con core bancario' },
      { group: 'Cloud y DevOps', items: 'AWS (Lambda, Scheduler, SQS, SNS, S3, DocumentDB, ElastiCache), CI/CD, Docker, Linux' },
      { group: 'Datos', items: 'Oracle, PostgreSQL, PostGIS, MongoDB, Redis, MySQL' },
      { group: 'Frontend', items: 'Angular, React, Next.js, Flutter' },
      { group: 'IA', items: 'Desarrollo asistido por agentes de IA, Spec-Driven Development (Spec Kit)' },
    ],
    projectsTitle: 'Proyectos personales',
    projectsIntro: 'Casi todo mi trabajo vive en repositorios privados de empresas. Estos son míos y públicos.',
    projects: [
      {
        name: 'S-HUB',
        href: 'https://github.com/JSanoja/s-media-hub',
        body: 'Centro multimedia autoalojado: una API transmite una biblioteca de películas por la red local a una app de Android TV con reproductor nativo.',
        stack: 'Node.js, Express, SQLite, Preact, Kotlin',
      },
      {
        name: 'Emulador de brazo robótico',
        href: 'https://github.com/JSanoja/ujap-emulador-brazo',
        body: 'Emulador 3D programable de un brazo robótico de cinco ejes, para mi tesis de posgrado. Corre como PWA y en Android.',
        stack: 'TypeScript, Babylon.js, Vite, Capacitor',
      },
      {
        name: 'Buscaminas',
        href: 'https://github.com/JSanoja/clasic-games',
        body: 'Mi versión del juego clásico, empaquetada con Docker.',
        stack: 'Angular, Docker',
      },
    ],
    educationTitle: 'Formación',
    education: [
      { title: 'Ingeniero Electrónico en Computación', place: 'Universidad Yacambú, Venezuela', years: '2003 – 2008' },
      {
        title: 'Especialización en Automatización Industrial',
        place: 'Universidad José Antonio Páez, Venezuela',
        years: '2011 – 2014, tesis en curso',
      },
    ],
    languagesTitle: 'Idiomas',
    languages: ['Español, nativo', 'Inglés, B2 (conversacional)'],
    contact: {
      title: 'Hablemos',
      body: 'Busco roles de Tech Lead, Engineering Manager o Senior Software Engineer, remoto desde Argentina o con reubicación. La forma más rápida de contactarme es LinkedIn.',
      links: [
        { label: 'LinkedIn', href: LINKEDIN },
        { label: 'GitHub', href: GITHUB },
      ],
    },
    footer: 'Hecho con Angular y publicado en Firebase.',
  },
};
