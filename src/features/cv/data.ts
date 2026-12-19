export interface Experience {
  company: string;
  context: string;
  role: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    company: 'María Chucena',
    context: 'Fábrica y comercio de indumentaria mayorista · Ramos Mejía',
    role: 'Referente de Sistemas y Operaciones Digitales',
    period: 'Oct 2021 – Actualidad',
    summary:
      'Ingresé como operario de corte. Fui asumiendo la automatización de la operación, los sistemas internos y, desde septiembre de 2026, el área comercial digital.',
    highlights: [
      'Lideré la migración de Ninox a Tiendanube (nov 2026): en uso en dos semanas, catálogo por variantes y control de stock recuperado.',
      'Diseñé y mantengo el sistema de gestión productiva en Excel/VBA: ~90% del proceso de cada corte, más de 700 cortes registrados.',
      'Relevamiento y especificación funcional del ERP web (7 módulos, 13 decisiones de arquitectura). Módulo de cortes en prueba piloto.',
      'Implementé n8n y Postiz sobre un VPS propio, e incorporé ChatGPT y Codex a reportes, stock y carga de productos.',
      'Acompaño al equipo en la adopción de cada herramienta nueva.',
    ],
  },
  {
    company: 'Óptica Gamah',
    context: 'Proyecto de transformación digital',
    role: 'Consultor / Implementador',
    period: '2026 · Proyecto cerrado',
    highlights: [
      'Migración del sistema legacy (Systop) a AppSheet + Google Sheets en menos de una semana.',
      'Digitalización de ~2 años de recetas. 3 usuarios trabajando desde cualquier dispositivo, sin incidencias.',
    ],
  },
  {
    company: 'Técnico IT independiente',
    context: 'PyMEs de Zona Oeste',
    role: 'Soporte técnico presencial',
    period: '2025 · 8 clientes',
    highlights: [
      'Diagnóstico de hardware, optimización, recuperación de datos e informes de antes y después.',
      'Recuperé el sistema de gestión de una constructora desde un disco en estado crítico.',
    ],
  },
  {
    company: "McDonald's",
    context: 'Mataderos',
    role: 'Crew Polivalente',
    period: '2018 – 2021',
    highlights: ['Rotación por todas las estaciones en equipos de hasta 15 personas.'],
  },
];

export const EDUCATION = [
  { title: 'Analista de Sistemas', place: 'Instituto de Tecnología ORT', detail: 'Título 2025 · validez nacional' },
  { title: 'Google Data Analytics', place: 'Coursera / Comunidad IT', detail: 'Certificado profesional' },
];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: 'Análisis y procesos',
    items: ['Relevamiento funcional', 'Especificación de requisitos', 'Mapeo y mejora de procesos', 'Gestión del cambio'],
  },
  {
    group: 'Plataformas y automatización',
    items: ['Tiendanube', 'n8n', 'Postiz', 'AppSheet', 'Google Apps Script', 'Excel / VBA'],
  },
  { group: 'IA aplicada', items: ['ChatGPT', 'Codex', 'Claude', 'Gemini', 'Agentes de IA'] },
  { group: 'Desarrollo', items: ['TypeScript', 'NestJS', 'React', 'PostgreSQL', 'Prisma', 'Docker'] },
];
