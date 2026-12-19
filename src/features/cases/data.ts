export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  metric: { value: string; label: string };
  tools: string[];
  status: 'En uso' | 'Prueba piloto' | 'Proyecto cerrado';
}

/** Casos reales. Mantener los estados honestos (ver docs/context/project-vision.md). */
export const CASES: CaseStudy[] = [
  {
    id: 'tiendanube',
    client: 'María Chucena',
    sector: 'Fábrica textil mayorista',
    title: 'De Ninox a Tiendanube en dos semanas',
    problem:
      'El sistema anterior cargaba cada prenda como una unidad suelta, sin talles, colores ni estampas. No había forma de saber qué stock había de verdad.',
    solution:
      'Lideré la migración a Tiendanube y reorganicé todo el catálogo por variantes. Acompañé al equipo en el uso diario.',
    result: 'En la segunda semana ya estaba en uso y se recuperó el control de stock.',
    metric: { value: '2 semanas', label: 'de cero a tienda en uso' },
    tools: ['Tiendanube', 'ChatGPT'],
    status: 'En uso',
  },
  {
    id: 'gestion-productiva',
    client: 'María Chucena',
    sector: 'Fábrica textil mayorista',
    title: 'Sistema de gestión productiva',
    problem:
      'Los cortes, costos, avíos y talleres se seguían a mano. Cada cálculo dependía de la memoria de alguien.',
    solution:
      'Diseñé un sistema en Excel/VBA con costeo por corte, cálculo de avíos, planillas de calidad, seguimiento por taller y avisos automáticos por WhatsApp.',
    result: 'Hoy un corte se resuelve en segundos y la fábrica opera sobre ese sistema.',
    metric: { value: '+700', label: 'cortes registrados · ~90% del proceso' },
    tools: ['Excel', 'VBA', 'Selenium'],
    status: 'En uso',
  },
  {
    id: 'optica',
    client: 'Óptica Gamah',
    sector: 'Salud / óptica',
    title: 'Adiós al sistema viejo en menos de una semana',
    problem:
      'Dependían de un sistema legacy (Systop) atado a una computadora y con años de recetas adentro.',
    solution:
      'Relevé cómo trabajaban y migré todo a AppSheet + Google Sheets, incluido el historial de recetas.',
    result: 'El equipo trabaja desde cualquier dispositivo y la migración no tuvo incidencias.',
    metric: { value: '< 7 días', label: 'migración completa · 3 usuarios' },
    tools: ['AppSheet', 'Google Sheets'],
    status: 'Proyecto cerrado',
  },
  {
    id: 'erp',
    client: 'María Chucena',
    sector: 'Fábrica textil mayorista',
    title: 'ERP web: primero entender, después programar',
    problem:
      'La operación creció más allá de lo que una planilla puede sostener.',
    solution:
      'Relevé el proceso productivo y escribí la especificación funcional: 7 módulos, roles y permisos, riesgos y 13 decisiones de arquitectura. Lidero el análisis y la mayor parte del desarrollo.',
    result: 'El módulo de cortes ya pasó por una prueba piloto.',
    metric: { value: '7 módulos', label: 'especificados · 13 decisiones documentadas' },
    tools: ['NestJS', 'React', 'PostgreSQL'],
    status: 'Prueba piloto',
  },
];
