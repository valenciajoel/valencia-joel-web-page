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
Joel pidió "más vida" sin caer en mil efectos. Cada movimiento tiene un motivo:
- **Hero:** el título entra línea por línea; retrato en duotono índigo sobre lino; punto que late junto a "Con agenda".
- **Cinta de principios** bajo el hero, lenta (60 s), se pausa al pasar el mouse.
- **Aparición suave al hacer scroll** (`data-reveal`, un solo IntersectionObserver en `BaseLayout.astro`). Sin JS, todo se ve.
- **Ilustración de línea** en "Sistemas a medida" (`SystemSketch.astro`): planilla, app y web conectadas; se dibuja al aparecer.
- **Contador** en la métrica +700. **Proceso:** la línea y los puntos avanzan con el scroll (CSS `animation-timeline`, con respaldo estático).
- **Hover:** subrayados que se dibujan, filas de servicios que se iluminan, tarjetas de trabajos que se aclaran, botón que se eleva 1 px.
- **Textura:** grano de papel muy suave en todo el sitio. **Ritmo:** fondos lino y lino claro alternados; número de sección grande en Newsreader itálica.
- Todo respeta `prefers-reduced-motion` (sin movimiento, contenido visible).

## Lo que evitamos a propósito
Fondo crema con serif y acento terracota, tarjetas redondeadas iguales, numeración 01/02/03 donde no hay secuencia,
rótulos en mayúsculas espaciadas, botones con flecha.
