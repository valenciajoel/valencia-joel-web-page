# Estructura del código

```
src/
├── content/profile.ts        # Fuente de verdad: nombre, rol, contacto, helpers de WhatsApp/mail
├── layouts/BaseLayout.astro  # <head>, SEO, header, footer, revelado al hacer scroll
├── components/ui/            # Compartido por 2+ features: Section, Button, SiteHeader, SiteFooter
├── features/
│   ├── hero/  pains/  method/  about/  toolkit/  contact/
│   ├── services/ (Services.astro + data.ts)
│   ├── cases/    (Cases.astro + data.ts)
│   └── cv/       (Resume.astro + data.ts)
├── pages/        # index, cv, 404: solo componen features
└── styles/global.css         # Tailwind 4 + tokens de diseño (@theme)
```

- Todo es estático (`output: "static"`). Sitemap con `@astrojs/sitemap`.
- Para cambiar textos, editar los `data.ts` o `profile.ts`, no los componentes.
- Alias `@/` → `src/`.
