/**
 * Fuente de verdad del sitio.
 * Todo dato de Joel que aparece en la web sale de acá. Si algo cambia
 * (un cargo, una métrica, un canal de contacto), se cambia en este archivo.
 *
 * Regla: nada inventado. Estados reales (en uso / prueba piloto / en desarrollo).
 */

export const profile = {
  name: 'Joel Valencia',
  fullName: 'Joel Damián Valencia',
  role: 'Asesor de Sistemas y Operaciones Digitales',
  degree: 'Analista de Sistemas (ORT)',
  location: 'Ramos Mejía, Buenos Aires',
  tagline: 'Conecto negocio, personas y tecnología.',
  /**
   * Empresa donde trabaja Joel. PENDIENTE: confirmar con la empresa que se la puede nombrar.
   * Si no hay permiso, cambiar a 'una fábrica textil mayorista' y se actualiza en toda la web.
   */
  employer: 'María Chucena',
  /** Mensaje único de llamado a la acción en toda la home. */
  ctaMessage: 'Hola Joel, quiero agendar la charla gratis de 30 minutos.',
  contact: {
    email: 'valenciajoeldamian@gmail.com',
    whatsapp: '5491131447823',
    whatsappLabel: '+54 9 11 3144-7823',
    whatsappMessage: 'Hola Joel, vi tu web y quiero charlar sobre mi negocio.',
    linkedin: 'https://www.linkedin.com/in/valencia-joel-damian',
    site: 'https://valenciajoel.com',
  },
} as const;

export const whatsappUrl = (message: string = profile.contact.whatsappMessage) =>
  `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailtoUrl = (subject = 'Consulta desde valenciajoel.com') =>
  `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}`;
