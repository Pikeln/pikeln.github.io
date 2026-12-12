# Arquitectura técnica (`brucepacheco.github.io`)

## 1. Visión general

El sitio utiliza **Astro** en modo estático puro (`output: 'static'` por defecto) para generar HTML, CSS y recursos optimizados sin depender de frameworks frontend en el navegador ni servicios backend.

```text
/
├── .github/workflows/deploy.yml     # Pipeline CI/CD para GitHub Pages
├── docs/
│   ├── site-audit.md                # Diagnóstico del sitio original
│   ├── architecture.md              # Este documento
│   └── publishing-guide.md          # Manual de publicación editorial
├── public/
│   ├── favicon.png                  # Favicon optimizado (192×192, ~4.4 KB)
│   └── robots.txt                   # Directivas de rastreo y sitemap
├── src/
│   ├── assets/img/                  # Imágenes fuente procesadas por astro:assets
│   ├── components/
│   │   ├── layout/                  # Header.astro, Footer.astro
│   │   └── blog/                    # ArticleCard, ArticleHeader, ArticleMetadata, ArticleNavigation, RelatedArticles
│   ├── content/blog/                # Artículos en Markdown (.md)
│   ├── content.config.ts            # Esquema Zod y loader glob()
│   ├── layouts/                     # BaseLayout.astro, ArticleLayout.astro
│   ├── lib/blog.ts                  # Helpers: filtros, fechas es-MX, lectura, relacionados, slugs
│   ├── pages/
│   │   ├── index.astro              # Sitio profesional principal (/)
│   │   ├── 404.astro                # Página de error (/404)
│   │   ├── rss.xml.ts               # Feed RSS (/rss.xml)
│   │   └── blog/
│   │       ├── index.astro          # Portada del blog (/blog/)
│   │       ├── [slug].astro         # Artículo individual (/blog/<slug>/)
│   │       ├── categoria/[category].astro
│   │       └── etiqueta/[tag].astro
│   ├── scripts/interacciones.js     # Interacciones vanilla preservadas
│   └── styles/                      # tokens.css, global.css, blog.css
├── astro.config.mjs
├── package.json
├── package-lock.json
└── tsconfig.json
```

## 2. Componentes y responsabilidades

- **`BaseLayout.astro`:** estructura HTML base (`lang="es-MX"`), `<head>` completo (canonical, Open Graph, Twitter Card, RSS, JSON-LD), `<Header />`, `<Footer />` y carga de `interacciones.js`.
- **`Header.astro`:** navegación sticky compartida entre `/` y `/blog/*`. Adapta automáticamente los enlaces a `#seccion` en `/` o `/#seccion` en subrutas, e incluye `Contacto` dentro del menú móvil (`<= 760px`).
- **`ArticleLayout.astro`:** extiende `BaseLayout.astro` con metadatos `article`, datos estructurados `BlogPosting` (JSON-LD), ancho de lectura cómodo (`780px`), etiquetas, navegación anterior/siguiente y artículos relacionados.
- **`src/lib/blog.ts`:** centraliza el ordenamiento cronológico, la exclusión de borradores en producción (`import.meta.env.DEV` vs producción), la normalización de slugs con acentos en español (`slugify`), el cálculo estimado de tiempo de lectura y la selección de artículos relacionados.

## 3. Dependencias

| Paquete | Tipo | Propósito |
|---|---|---|
| `astro` | Producción (build) | Generador estático, optimización de imágenes (`sharp`), Markdown y Shiki |
| `@astrojs/sitemap` | Producción (build) | Generación automática de `sitemap-index.xml` |
| `@astrojs/rss` | Producción (build) | Generación de `/rss.xml` |
| `@astrojs/check` | Desarrollo | Verificación de tipos y plantillas `.astro` |
| `typescript` | Desarrollo | Tipado estricto (`astro/tsconfigs/strict`) |

Ninguna de estas dependencias se envía al navegador como framework cliente.

## 4. Decisiones técnicas clave

1. **Preservación de identidad visual:** los tokens de color, tipografía del sistema, gradientes y animaciones del `index.html` original se extrajeron sin alterarlos en `tokens.css` y `global.css`; `blog.css` extiende el mismo lenguaje visual.
2. **Optimización de imágenes:** `hero_imagen.png` (`5.40 MB`) y `bp-bco.png` (`5.36 MB`) pasan por `astro:assets` a formato WebP redimensionado, y el favicon se redujo a `4.4 KB`.
3. **Exclusión estricta de borradores:** `draft: true` solo se renderiza en `npm run dev`. En `npm run build` y en `/rss.xml`, los borradores quedan excluidos de todas las rutas, listados, categorías, etiquetas y del sitemap.
4. **Sin categorías vacías:** las rutas `/blog/categoria/[category]/` y `/blog/etiqueta/[tag]/` se generan dinámicamente solo a partir de artículos publicados.

## 5. Configuración de despliegue

- `astro.config.mjs` define `site: 'https://brucepacheco.github.io'` y `base: '/'`.
- `.github/workflows/deploy.yml` ejecuta `npm ci`, `npm run check` y `npm run build` en un job `build` separado antes de subir el artefacto y publicarlo con `actions/deploy-pages@v4`.
- Permisos acotados a `contents: read`, `pages: write`, `id-token: write`.

## 6. Limitaciones conocidas

- La publicación es basada en Git (sin CMS visual).
- La búsqueda de texto completo y la paginación no se activan hasta que el volumen de artículos lo justifique.
- Al trabajar desde Windows sobre rutas UNC de WSL (`\\wsl.localhost\...`), se recomienda ejecutar los comandos de `npm` y `git` directamente dentro de la terminal de Ubuntu (WSL) para evitar limitaciones de `cmd.exe` con rutas UNC.
