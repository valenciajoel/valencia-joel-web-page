# Diseño

Cálido, claro y profesional. Tiene que sentirse cercano para un dueño de PyME, no como un panel técnico.

## Colores (tokens en `src/styles/global.css`)
- `paper` #f5f2eb (fondo) · `paper-2` #ece7dc (secciones alternas)
- `ink` #17181c (texto y secciones oscuras) · `ink-soft` #4a4d55 (texto secundario)
- `brand` #0f6b5c (verde: acciones y estado "En uso") · `brand-soft` #d6ebe5
- `accent` #e8a33d (ámbar: subrayados, viñetas, "Prueba piloto")
- `line` #d9d3c6 (bordes)

## Tipografía (Fontsource, sin requests a Google)
- Títulos: Bricolage Grotesque · Texto: Inter · Etiquetas y datos: JetBrains Mono

## Componentes
- Tarjetas con borde fino y esquinas grandes (rounded-3xl), sin sombras.
- Botones redondeados (rounded-full). Primario verde, secundario con borde.
- Secciones con `eyebrow` en mono + título grande.

## Movimiento
Solo un revelado suave al entrar en pantalla (IntersectionObserver). Respeta `prefers-reduced-motion`.
