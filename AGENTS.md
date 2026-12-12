# AGENTS.md

Guía de gobierno para agentes de código que trabajen en `brucepacheco.github.io` (sitio profesional y blog técnico estático en Astro 5, idioma `es-MX`).

## Documentación de referencia

Antes de hacer cambios sustanciales, consulta la fuente de verdad correspondiente en vez de duplicar reglas:

- **Arquitectura, componentes y despliegue:** `docs/architecture.md`
- **Publicación y gestión de artículos del blog:** `docs/publishing-guide.md`
- **Plantilla base de artículos:** `src/content/blog/plantilla-borrador-ejemplo.md`
- **Esquema de contenido (Zod):** `src/content.config.ts`

## Reglas técnicas e invariantes

1. **Sitio estático puro:** mantener Astro en modo estático (`output: 'static'`). No agregar frameworks frontend cliente (React, Vue, Tailwind, etc.) ni dependencias pesadas salvo solicitud explícita.
2. **Identidad visual consistente:** preservar los tokens, tipografía y estilos definidos en `src/styles/tokens.css`, `src/styles/global.css` y `src/styles/blog.css`.
3. **Idioma y localización:** el contenido, metadatos, fechas y etiquetas visibles deben estar en español (`es-MX`).
4. **Imágenes optimizadas:** usar `astro:assets` para nuevas imágenes locales (evitar subir archivos pesados sin procesar en `public/`). Incluir siempre texto alternativo (`alt`) descriptivo.
5. **SEO y feeds intactos:** no romper la generación de `sitemap-index.xml`, `/rss.xml`, metadatos Open Graph / Twitter Card ni datos estructurados JSON-LD (`BaseLayout.astro`, `ArticleLayout.astro`).
6. **Exclusión de borradores:** cualquier cambio en listados, categorías, etiquetas, búsqueda o RSS debe seguir excluyendo artículos con `draft: true` en compilaciones de producción (`npm run build`).

## Reglas para artículos del blog

Al crear o editar un post, sigue `docs/publishing-guide.md` y respeta estas reglas:

- **Ubicación y slug:** crear en `src/content/blog/<slug>.md` usando minúsculas, guiones medios (`-`), sin espacios, sin acentos ni caracteres especiales.
- **Frontmatter válido:** cumplir estrictamente con `src/content.config.ts` (`title`, `description`, `publishedAt`, `category`, etc.).
- **Borrador por defecto:** usar `draft: true` al crear un artículo nuevo, salvo que el usuario indique explícitamente publicarlo (`draft: false`).
- **Imágenes del artículo:** guardar en `src/assets/blog/<slug>/` y referenciar con ruta relativa desde el Markdown (`../../assets/blog/<slug>/archivo.png`).
- **Categorías y etiquetas:** reutilizar categorías consistentes (`Infraestructura`, `Cloud`, `Automatización`, `Aprendizaje y certificaciones`, `Proyectos y experiencias`) y entre 2 y 5 etiquetas concretas.

## Comandos y verificación

Antes de dar por terminado cualquier cambio de código o contenido, validar con:

```bash
npm run check
npm run build
```

- Para desarrollo local (incluye borradores): `npm run dev`
- Para previsualizar la compilación de producción (sin borradores): `npm run preview`
- **Entorno:** si el proyecto está en WSL (`\\wsl.localhost\...`), ejecutar los comandos de `npm` y `git` preferiblemente desde WSL para evitar problemas con rutas UNC.

## Git y despliegue

- El despliegue a GitHub Pages corre mediante `.github/workflows/deploy.yml` al hacer push.
- No hacer `git commit` ni `git push` sin confirmación explícita del usuario.
