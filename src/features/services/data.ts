export interface Service {
  id: string;
  /** Una palabra que resume para qué sirve. */
  category: string;
  title: string;
  pitch: string;
  includes: string[];
  forWho: string;
}

/** Servicios de asesoría. Orden = prioridad comercial. */
export const SERVICES: Service[] = [
  {
    id: 'diagnostico',
    category: 'Ordenar',
    title: 'Diagnóstico de procesos',
    pitch:
      'Recorro tu negocio área por área y te digo dónde se pierde tiempo, plata o control. Sin vender herramientas de entrada.',
    includes: [
      'Relevamiento con dueños y equipo',
      'Mapa de procesos actual',
      'Lista priorizada de mejoras con costo y esfuerzo',
    ],
    forWho: 'Para el que siente que "algo no cierra" pero no sabe por dónde empezar.',
  },
  {
    id: 'ecommerce',
    category: 'Vender',
    title: 'Tienda online y control de stock',
    pitch:
      'Pongo en marcha o reordeno tu tienda en Tiendanube: catálogo por variantes, stock que coincide con la realidad y un equipo que sabe usarla.',
    includes: [
      'Migración desde planillas u otros sistemas',
      'Catálogo por variantes (talle, color, modelo)',
      'Capacitación al equipo',
    ],
    forWho: 'Para comercios y mayoristas que venden por redes y pierden el control del stock.',
  },
  {
    id: 'automatizacion',
    category: 'Automatizar',
    title: 'Automatizaciones',
    pitch:
      'Las tareas repetitivas las hace una máquina: avisos, reportes, carga de datos, publicaciones en redes.',
    includes: [
      'Flujos con n8n, Apps Script o Excel/VBA',
      'Integración entre las herramientas que ya usás',
      'Documentación para que no dependas de mí',
    ],
    forWho: 'Para equipos chicos que pasan horas copiando datos de un lado a otro.',
  },
  {
    id: 'ia',
    category: 'Aprovechar la IA',
    title: 'IA aplicada al día a día',
    pitch:
      'ChatGPT, Claude y agentes de IA trabajando como un empleado más: reportes, atención, contenido y carga de productos.',
    includes: [
      'Casos de uso concretos para tu negocio',
      'Configuración y prompts listos para usar',
      'Acompañamiento hasta que el equipo lo adopta',
    ],
    forWho: 'Para el que escucha hablar de IA todos los días y no sabe cómo bajarla a su negocio.',
  },
  {
    id: 'sistemas',
    category: 'Gestionar',
    title: 'Sistemas de gestión a medida',
    pitch:
      'Cuando el Excel ya no da más: una app simple (AppSheet) o un sistema web, según lo que el negocio necesite de verdad.',
    includes: [
      'Especificación funcional antes de programar',
      'Migración de datos históricos',
      'Acceso desde cualquier dispositivo',
    ],
    forWho: 'Para negocios que dependen de un sistema viejo o de una planilla que solo entiende una persona.',
  },
];
