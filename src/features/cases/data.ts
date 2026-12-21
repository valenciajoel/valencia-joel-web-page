import { profile } from '@/content/profile';

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  /** Antes y después, en una o dos frases cortas. Sin jerga. */
  summary: string;
  metric: { value: string; label: string };
  tools: string[];
  status: 'En uso' | 'Prueba piloto' | 'Proyecto cerrado';
}

/** Casos reales. Mantener los estados honestos (ver docs/context/project-vision.md). */
export const CASES: CaseStudy[] = [
  {
    id: 'tiendanube',
    client: profile.employer,
    title: 'Una tienda online que muestra el stock real',
    summary: 'El sistema anterior no distinguía talles ni colores. Lideré el pase a Tiendanube y el equipo la usa desde la segunda semana.',
    metric: { value: '2 semanas', label: 'de cero a tienda en uso' },
    tools: ['Tiendanube'],
    status: 'En uso',
  },
  {
    id: 'gestion-productiva',
    client: profile.employer,
    title: 'La producción, fuera de los cuadernos',
    summary: 'Costos, avíos y talleres se calculaban a mano. Hoy un corte se resuelve en segundos.',
    metric: { value: '+700', label: 'cortes registrados' },
    tools: ['Excel', 'VBA'],
    status: 'En uso',
  },
  {
    id: 'optica',
    client: 'Óptica Gamah',
    title: 'Del programa viejo a la nube',
    summary: 'Su sistema solo andaba en una computadora. Lo pasé a una app con todo el historial de recetas, sin incidencias.',
    metric: { value: '< 7 días', label: 'migración completa' },
    tools: ['AppSheet', 'Google Sheets'],
    status: 'Proyecto cerrado',
  },
  {
    id: 'erp',
    client: profile.employer,
    title: 'Un sistema propio para cuando la planilla no alcanza',
    summary: 'Relevé el proceso y documenté cada decisión antes de programar. El primer módulo ya pasó una prueba piloto.',
    metric: { value: '7 módulos', label: 'especificados' },
    tools: ['NestJS', 'React', 'PostgreSQL'],
    status: 'Prueba piloto',
  },
];
