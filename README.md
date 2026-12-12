# Bruce Pacheco | Infraestructura y Consultoría Tecnológica

Sitio profesional y blog técnico de Bruce Pacheco, construido con **Astro** (generación estática pura) y publicado en **GitHub Pages** en [https://brucepacheco.github.io/](https://brucepacheco.github.io/).

## Tecnologías

- **Astro 5** (HTML estático, cero JavaScript de framework en cliente, optimización de imágenes con `astro:assets` y resaltado de código con Shiki).
- **Content Collections (Markdown + Zod)** para gestionar artículos, categorías, etiquetas y borradores.
- **CSS nativo** organizado en tokens y hojas modulares (`tokens.css`, `global.css`, `blog.css`).
- **JavaScript vanilla mínimo** (`src/scripts/interacciones.js`) únicamente para navegación móvil, header sticky, animaciones `.reveal`, spotlight en tarjetas y el botón de contacto con el asistente.
- **SEO y distribución:** `@astrojs/sitemap`, `@astrojs/rss`, Open Graph, `robots.txt` y datos estructurados JSON-LD (`Person`, `Blog`, `BlogPosting`).

## Requisitos

- **Node.js** `>= 22.12.0` (recomendado Node 22 o 24 LTS)
- **npm** `>= 10`

## Instalación

```bash
npm ci
```

## Ejecución local

```bash
npm run dev
```

Abre `http://localhost:4321`. En modo desarrollo (`npm run dev`), los artículos con `draft: true` son visibles con la etiqueta **Borrador** para previsualización local.

## Validación y compilación

```bash
npm run check
npm run build
npm run preview
```

La compilación genera el sitio estático final en `dist/` y **excluye automáticamente** cualquier artículo marcado con `draft: true`.

## Despliegue en GitHub Pages

El despliegue está automatizado mediante [.github/workflows/deploy.yml](.github/workflows/deploy.yml) al hacer push a `main`.

> **Configuración única en GitHub:** en *Settings → Pages → Build and deployment*, selecciona **Source: GitHub Actions**.

## Documentación adicional

- [Auditoría del sitio original](docs/site-audit.md)
- [Arquitectura técnica](docs/architecture.md)
- [Guía de publicación del blog](docs/publishing-guide.md)
