# Guía de publicación del blog técnico

Esta guía explica cómo crear, previsualizar, publicar, actualizar y retirar artículos del blog sin modificar HTML manualmente.

---

## 1. Crear un artículo nuevo

Crea un archivo `.md` dentro de `src/content/blog/`. El nombre del archivo define la URL final del artículo:

- Archivo: `src/content/blog/guia-proxmox-windows-server.md`
- URL publicada: `https://brucepacheco.github.io/blog/guia-proxmox-windows-server/`

Usa minúsculas, guiones medios (`-`), sin espacios, sin acentos ni caracteres especiales.

### Plantilla de frontmatter

```yaml
---
title: "Título claro y descriptivo del artículo"
description: "Resumen breve (120–160 caracteres) que aparece en tarjetas y buscadores."
publishedAt: 2026-12-11
updatedAt: 2026-12-11
category: "Infraestructura"
tags:
  - Windows Server
  - Proxmox
  - Virtualización
draft: true
featured: false
---

Contenido del artículo en Markdown...
```

### Campos disponibles

| Campo | Obligatorio | Descripción |
|---|---|---|
| `title` | Sí | Título principal del artículo (mín. 5 caracteres). |
| `description` | Sí | Resumen editorial y metadescripción SEO (mín. 10 caracteres). |
| `publishedAt` | Sí | Fecha de publicación en formato `YYYY-MM-DD`. |
| `updatedAt` | No | Fecha de última actualización (`YYYY-MM-DD`). Solo se muestra si difiere de `publishedAt`. |
| `category` | Sí | Categoría principal del artículo. |
| `tags` | No | Lista de etiquetas temáticas (por defecto `[]`). |
| `draft` | No | `true` para mantener como borrador; `false` para publicar. |
| `featured` | No | `true` para fijar como artículo destacado en `/blog/`. |
| `coverImage` | No | Ruta relativa a una imagen local (ej. `../../assets/blog/portada.png`). |
| `coverAlt` | No | Texto alternativo descriptivo para `coverImage`. |

---

## 2. Agregar imágenes

### Opción recomendada (optimización automática)

1. Guarda las imágenes del artículo en `src/assets/blog/<slug-del-articulo>/`.
2. Referéncialas con ruta relativa desde el Markdown:

```markdown
![Diagrama de red virtual](../../assets/blog/mi-articulo/diagrama.png)
```

Astro las optimizará automáticamente en tiempo de compilación. Incluye siempre texto alternativo (`alt`) claro.

---

## 3. Asignar categorías

Categorías sugeridas (úsalas solo cuando tengas contenido real para ellas):

- `Infraestructura`
- `Cloud`
- `Automatización`
- `Aprendizaje y certificaciones`
- `Proyectos y experiencias`

No se generan páginas para categorías sin artículos publicados.

---

## 4. Utilizar etiquetas (`tags`)

Usa entre 2 y 5 etiquetas concretas y consistentes (por ejemplo: `Azure`, `PowerShell`, `Docker`, `Proxmox VE`, `Windows Server`, `Linux`, `Redes`). Cada etiqueta genera automáticamente su página en `/blog/etiqueta/<etiqueta>/` y alimenta el módulo de artículos relacionados.

---

## 5. Guardar borradores

Mantén `draft: true` en el frontmatter mientras redactas:

- En desarrollo local (`npm run dev`), el artículo aparecerá con la insignia **Borrador** para revisión.
- En producción (`npm run build`), el artículo **no se compila**, no aparece en `/blog/`, ni en categorías, ni en etiquetas, ni en `sitemap-index.xml`, ni en `/rss.xml`.

---

## 6. Previsualizar localmente

Ejecuta en tu terminal (idealmente desde WSL):

```bash
npm run dev
```

Abre `http://localhost:4321/blog/` para revisar el listado, el artículo individual, los bloques de código y la vista móvil.

Para simular exactamente lo que saldrá a producción (sin borradores):

```bash
npm run check
npm run build
npm run preview
```

---

## 7. Publicar un artículo

1. Cambia `draft: false` en el frontmatter.
2. Verifica localmente con `npm run check` y `npm run build`.
3. Haz commit y push a `main`:

```bash
git add src/content/blog/tu-articulo.md
git commit -m "Publicar artículo: Título del artículo"
git push origin main
```

GitHub Actions validará, compilará y publicará automáticamente en GitHub Pages.

---

## 8. Actualizar un artículo existente

1. Edita el archivo `.md` correspondiente.
2. Actualiza el campo `updatedAt: YYYY-MM-DD` con la fecha del cambio.
3. Valida localmente, haz commit y push a `main`.

---

## 9. Retirar contenido

- **Retiro temporal:** cambia `draft: true` en el frontmatter y sube el cambio; el artículo desaparecerá de producción sin perderse del historial.
- **Eliminación definitiva:** elimina el archivo `.md` (y sus imágenes asociadas en `src/assets/blog/`) con `git rm`, haz commit y push a `main`.
