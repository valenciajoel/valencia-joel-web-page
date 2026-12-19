# AGENTS.md: web de Joel Valencia

> "Conecto negocio, personas y tecnología."

## Qué es este sitio
La carta de presentación de **Joel Valencia, Asesor de Sistemas y Operaciones Digitales** y Analista de Sistemas (ORT).
Su público principal son **dueños y gerentes de PyMEs** que buscan a alguien que entienda su negocio y les implemente
soluciones (e-commerce, automatizaciones, IA, sistemas de gestión). El público secundario son **recruiters** (página `/cv`).

Ya **no** es un portfolio de "Software Architect & Fullstack Developer" para CTOs. No volver a ese posicionamiento.

## Mapa de contexto
- **Visión, público y tono:** [`docs/context/project-vision.md`](docs/context/project-vision.md)
- **Secciones y qué debe lograr cada una:** [`docs/context/sections.md`](docs/context/sections.md)
- **Estructura del código:** [`docs/context/structure.md`](docs/context/structure.md)
- **Diseño visual:** [`docs/context/design-specs.md`](docs/context/design-specs.md)

## Reglas
1. **Nada inventado.** Todo dato sale de `src/content/profile.ts` y de los `data.ts` de cada feature. Los estados son reales:
   el ERP está en **prueba piloto**, no "en producción". Jolux no se muestra como empresa activa. UNLaM no figura "en curso".
2. **Scope Rule:** lo que usa una sola feature vive en `src/features/<feature>/`. Lo que usan 2+ features va a `src/components/ui/`.
3. **Screaming Architecture:** las carpetas de `src/features/` dicen qué es el negocio (servicios, casos, método), no cómo está hecho.
4. **Performance:** Astro estático, cero JS por defecto. Solo se agrega JS cuando una interacción lo necesita.
5. **Tono:** español rioplatense, claro, sin jerga técnica innecesaria. Hablarle al dueño de una PyME, no a un programador.

## Comandos
- `bun install` · `bun dev` (http://localhost:4321) · `bun run build` (incluye `astro check`) · `bun run preview`

## Estado
- [x] Migración de Next.js a Astro con todas las secciones base.
- [ ] Foto real de Joel en "Sobre mí".
- [ ] Formulario de contacto (hoy: WhatsApp y email).
- [ ] Caso Tiendanube con capturas.
- [ ] Deploy en valenciajoel.com.
