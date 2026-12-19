# Diseño

Sobrio, solemne, cálido y minimalista. Tiene que sentirse cercano para un dueño de PyME, no como un panel técnico.

## Colores (tokens en `src/styles/global.css`)
Dirección: sobrio, solemne, cálido y minimalista. Tonos apagados, mucho aire, nada saturado.
- `paper` #f4efe7 (hueso, fondo) · `paper-2` #ebe4d8 (secciones alternas)
- `ink` #2b2520 (tinta marrón, texto y secciones oscuras) · `ink-soft` #6e655c
- `brand` #6f4e37 (nogal: acciones y estado "En uso") · `brand-soft` #e6dccd
- `accent` #b4935e (bronce apagado: detalles y "Prueba piloto")
- `line` #dcd3c6

## Tipografía (Fontsource, sin requests a Google)
- Títulos: Fraunces (serif cálida: confianza y cercanía) · Texto y etiquetas: Plus Jakarta Sans
- Sin tipografías monoespaciadas: el sitio le habla a dueños de PyMEs, no a programadores.

## Componentes
- Tarjetas con borde fino y esquinas grandes (rounded-3xl), sin sombras.
- Botones redondeados (rounded-full). Primario verde, secundario con borde.
- Secciones con `eyebrow` en mayúsculas espaciadas + título grande.

## Movimiento
Solo un revelado suave al entrar en pantalla (IntersectionObserver). Respeta `prefers-reduced-motion`.
