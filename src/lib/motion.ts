/**
 * Movimiento con GSAP: se carga después de la primera pintura y nunca con prefers-reduced-motion.
 * Si no carga, la página funciona igual (todo tiene respaldo en CSS).
 *
 * - Hilo: una costura bajo la cabecera que avanza con la lectura de la página.
 * - Índice vivo: el menú marca la sección en la que estás.
 * - Sistemas a medida: en compu, el dibujo se arma al ritmo del scroll.
 * - Tela de lino 3D en el hero (Three.js), solo en compu.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const thread = document.querySelector<HTMLElement>('[data-thread]');
  if (thread) {
    gsap.fromTo(
      thread,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      },
    );
  }

  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((link) => {
    const id = link.hash.slice(1);
    const section = id && document.getElementById(id);
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      toggleClass: { targets: link, className: 'is-active' },
    });
  });

  // Tela 3D del hero: solo en compu con mouse. Three se descarga recién acá.
  const cloth = document.querySelector<HTMLElement>('[data-cloth]');
  if (cloth && matchMedia('(min-width: 1024px) and (pointer: fine)').matches) {
    import('@/features/hero/cloth').then((m) => m.initCloth(cloth)).catch(() => {});
  }

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const sketch = document.querySelector<SVGSVGElement>('svg.draw');
    if (!sketch) return;
    sketch.classList.add('is-scrubbed');
    const pieces = sketch.querySelectorAll(':scope > :not(.link):not(.node)');
    const links = sketch.querySelectorAll('.link');
    const node = sketch.querySelector('.node');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sketch, start: 'top 85%', end: 'center 45%', scrub: 0.6 },
    });
    tl.fromTo(pieces, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.06, ease: 'power2.out' })
      .fromTo(links, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.25, ease: 'power1.inOut' }, '+=0.2')
      .fromTo(node, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' });
    return () => sketch.classList.remove('is-scrubbed');
  });
}
