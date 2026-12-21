# Diseño

Dirección pedida por Joel: **sobrio, solemne, cálido y minimalista**. Nada de estética "template" ni de panel técnico.

## Idea
Lino e índigo: la tela cruda y el teñido del denim, en guiño a la fábrica textil donde Joel empezó.
Layout editorial: cada sección tiene su nombre en una columna de margen a la izquierda (como el índice al margen de un libro)
y el contenido en las 9 columnas restantes. Todo alineado a la izquierda. Sin tarjetas: listas con filetes finos y mucho aire.

## Colores (tokens en `src/styles/global.css`)
- `linen` #e8e4db (fondo) · `linen-light` #f2efe9
- `indigo` #1e2a45 (texto, botones, secciones oscuras) · `indigo-soft` #c8cdd8 (texto secundario sobre índigo)
- `stone` #66645f (texto secundario) · `rule` #cfcac0 (filetes)

Un solo color de acción: índigo. Sin acentos brillantes.

## Tipografía
- **Familjen Grotesk**: títulos, navegación, etiquetas y datos. Títulos grandes y apretados (tracking negativo).
- **Newsreader**: texto de lectura, 19px, interlineado 1.6. Itálica para frases destacadas (problemas, resultados).
- Sin mayúsculas sostenidas, sin monoespaciadas, sin rótulos encima de cada título.

## Movimiento
Joel pidió "más vida" sin caer en mil efectos. Cada movimiento tiene un motivo. Revisado en dic 2026 con jueces de UI/UX, diseño gráfico y motion.
- **Escala de tiempos única** (`global.css`): 150 ms hover, 300 ms interfaz, 600 ms apariciones, 700 ms hero. Curva `cubic-bezier(.16,1,.3,1)`.
- **Hero:** el título entra línea por línea (700 ms, 90 ms entre líneas); el botón está listo a ~1 s; la foto entra solo con opacidad.
  El marco de la foto es un **pespunte** punteado (guiño textil, usado una sola vez). El punto junto a "Con agenda" late 3 veces.
- **Principios** fijos bajo el hero (no hay cinta en movimiento: cortaba frases y no se podía pausar).
- **Aparición suave al hacer scroll** por bloque (`data-reveal`, un IntersectionObserver en `BaseLayout.astro`). Si el script no corre en 2,5 s, todo se muestra.
- **Ilustración** en "Sistemas a medida" (`SystemSketch.astro`): se arma en ~2 s, primero las piezas, después las conexiones, al final el punto que las une.
- **Proceso:** una sola línea de tiempo (`--pasos`) mueve la línea y prende cada punto al alcanzarlo. Sin soporte, todo lleno.
- **Hover** solo en lo que se puede clickear: subrayados que se dibujan y botones que cambian de tono. Sin sombras ni elevación.
- **Textura:** grano de papel suave sin modos de fusión. **Ritmo:** fondos lino y lino claro; filete a todo el ancho solo entre dos secciones del mismo fondo.
- Sin contadores animados: la sección dice "estado real".
- **GSAP** (`src/lib/motion.ts`, se carga cuando el navegador está libre): hilo punteado bajo la cabecera que avanza con la lectura,
  menú que marca la sección activa y, en compu, el dibujo de "Sistemas a medida" que se arma al ritmo del scroll.
- **Three.js** (`src/features/hero/cloth.ts`): tela de lino 3D tenue detrás del hero, que ondula y responde al mouse.
  Solo en compu con mouse; se desvanece hacia el título, se pausa fuera de pantalla y nunca se descarga en el celular.
- Todo respeta `prefers-reduced-motion` (sin movimiento, contenido visible).

## Lo que evitamos a propósito
Fondo crema con serif y acento terracota, tarjetas redondeadas iguales, numeración 01/02/03 donde no hay secuencia,
rótulos en mayúsculas espaciadas, botones con flecha.
