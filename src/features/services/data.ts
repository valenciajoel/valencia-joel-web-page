export interface Service {
  id: string;
  title: string;
  /** Una frase: qué gana el negocio. */
  promise: string;
  /** Qué hago concretamente, en una línea. */
  detail: string;
}

/** Servicios de asesoría. Orden = prioridad comercial. El primero es el servicio destacado. */
export const SERVICES: Service[] = [
  {
    id: 'sistemas',
    title: 'Sistemas a medida',
    promise: 'Un sistema pensado para cómo trabaja tu negocio, no al revés.',
    detail: 'Creo sistemas que se adaptan a tu forma de trabajar. No estoy casado con ninguna plataforma: según lo que necesites, puede ser una app para el celular, una planilla automatizada o un sistema web completo. Primero definimos juntos qué tiene que hacer, después lo construyo y te acompaño hasta que tu equipo lo usa.',
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico de procesos',
    promise: 'Saber dónde se te va el tiempo, la plata y el control, antes de gastar en una herramienta.',
    detail: 'Recorro el negocio área por área con vos y tu equipo, y te entrego una lista de mejoras ordenada por costo y esfuerzo.',
  },
  {
    id: 'ecommerce',
    title: 'Tienda online y stock',
    promise: 'Que lo que dice la tienda sea lo que hay en el depósito.',
    detail: 'Pongo en marcha o reordeno tu Tiendanube: catálogo por talle, color y modelo, migración desde planillas y un equipo que sabe usarla.',
  },
  {
    id: 'automatizacion',
    title: 'Automatizaciones',
    promise: 'Menos horas copiando datos de un lado a otro.',
    detail: 'Avisos, reportes, carga de datos y publicaciones que se hacen solos, con la herramienta que mejor encaje en lo que ya usás. Documentado, para que no dependas de mí.',
  },
  {
    id: 'ia',
    title: 'IA en el día a día',
    promise: 'La IA trabajando como un empleado más, no como una promesa.',
    detail: 'Casos de uso concretos con ChatGPT, Claude y agentes: reportes, atención, contenido y carga de productos. Configurado y explicado.',
  },
];
