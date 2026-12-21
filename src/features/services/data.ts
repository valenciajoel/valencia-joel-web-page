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
    promise: 'Un sistema hecho para cómo trabaja tu negocio, no al revés.',
    detail: 'Puede ser una app para el celular, una planilla automatizada o un sistema web. Elijo la herramienta según lo que necesitás.',
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico de procesos',
    promise: 'Saber dónde se te va el tiempo y la plata, antes de gastar en una herramienta.',
    detail: 'Una lista de mejoras ordenada por costo y esfuerzo.',
  },
  {
    id: 'ecommerce',
    title: 'Tienda online y stock',
    promise: 'Que lo que dice la tienda sea lo que hay en el depósito.',
    detail: 'Tiendanube con catálogo por talle, color y modelo.',
  },
  {
    id: 'automatizacion',
    title: 'Automatizaciones',
    promise: 'Menos horas copiando datos de un lado a otro.',
    detail: 'Avisos, reportes y cargas que se hacen solos.',
  },
  {
    id: 'ia',
    title: 'IA en el día a día',
    promise: 'La IA trabajando como un empleado más.',
    detail: 'Reportes, atención y carga de productos, configurado y explicado.',
  },
];
