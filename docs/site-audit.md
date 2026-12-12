# Auditoría del sitio existente (`brucepacheco.github.io`)

**Fecha de auditoría:** 2026-12-11  
**Rama de referencia analizada:** `main` (`6cf5c02`)  
**Sitio publicado:** `https://brucepacheco.github.io/`

---

## 1. Arquitectura actual

El proyecto es un sitio estático monolítico de una sola página (*single-page portfolio*) alojado directamente en la raíz de GitHub Pages (`brucepacheco.github.io`), sin proceso de compilación ni dependencias externas.

### Estructura del repositorio original

```text
brucepacheco.github.io/
├── assets/
│   └── img/
│       ├── bp-bco.png          # 2048×2048 px (5.36 MB) — logotipo del header y favicon
│       └── hero_imagen.png     # 1664×2496 px (5.40 MB) — retrato principal en hero
├── index.html                  # 1,469 líneas (52.1 KB) — HTML + CSS + JS embebidos
└── README.md                   # 24 bytes
```

### Organización interna de `index.html`

- **Metadatos `<head>` (`L1–L16`):** `lang="es-MX"`, charset UTF-8, viewport, título, descripción, autor, `theme-color: #07090f`, etiquetas Open Graph básicas (`og:title`, `og:description`, `og:type`, `og:url`) y favicon PNG.
- **Estilos `<style>` (`L17–L1072`):** ~1,055 líneas de CSS nativo con variables en `:root`, reset, accesibilidad, layout, componentes, animaciones `.reveal` y 5 media queries responsivas.
- **Estructura semántica `<body>` (`L1075–L1420`):** `<header>`, `<main id="contenido">` con 6 bloques (`#inicio`, `#sobre-mi`, `#experiencia`, `#proyectos`, `#credenciales`, `#contacto`) y `<footer>`. Todos los íconos son `<svg>` inline.
- **Lógica `<script>` (`L1422–L1466`):** IIFE de 44 líneas en JavaScript vanilla (ES5) sin dependencias de terceros.
- **Despliegue:** publicación directa desde rama `main` en GitHub Pages, sin workflows de GitHub Actions ni archivo `CNAME`.

---

## 2. Inventario de componentes

| Componente | Clases / Selectores | Descripción | Reutilizable en el blog |
|---|---|---|---|
| Enlace de salto | `.skip` | Accesibilidad para saltar al contenido principal | Sí (global) |
| Fondo atmosférico | `.bg-glow`, `.bg-grid` | Resplandor radial + rejilla `64×64px` con máscara | Sí (encabezado de `/blog/`) |
| Encabezado y navegación | `header`, `.nav`, `.logo`, `.menu`, `.nav-cta`, `.toggle` | Barra sticky con `backdrop-filter`, logo, menú y botón móvil | Sí (global, agregando `/blog/`) |
| Hero | `.hero`, `.hero-grid`, `.hero-media`, `.badge`, `.actions` | Retrato con máscara suave, título con gradiente y CTAs | Específico de `/` |
| Franja de datos | `.facts`, `.fact` | 4 métricas clave en grilla con bordes internos | Específico de `/` |
| Encabezado de sección | `.kicker`, `h2`, `.sec-intro`, `.divider` | Etiqueta cian con línea horizontal, título bicolor y separador | Sí (secciones y artículos) |
| Sobre mí y trayectoria | `.about`, `.about-text`, `.timeline` | Dos columnas con texto y línea de tiempo vertical | Específico de `/` |
| Tarjetas interactivas | `.grid`, `.card`, `.icon`, `.tags`, `.tag` | Tarjetas con borde translúcido y spotlight radial en hover | Sí (base para tarjetas de artículos) |
| Casos / Proyectos | `.projects`, `.project`, `.meta`, `.note` | Tarjetas numeradas con metadatos `<dl>` y nota informativa | Específico de `/` |
| Credenciales | `.cred-feature`, `.cred-groups`, `.cred-group`, `.cred-list`, `.focus` | Certificación principal AZ-104, grupos de certificaciones y áreas en formación | Específico de `/` |
| Contacto y asistente | `.contact`, `.contact-links`, `.contact-assistant`, `.assistant-badge` | Enlaces a GitHub/LinkedIn/X y módulo de contacto con Filomeno Ramón | Específico de `/` |
| Botones | `.btn`, `.btn-primary`, `.btn-ghost` | Botones primarios y secundarios consistentes | Sí (navegación y CTAs) |
| Pie de página | `footer`, `.foot` | Copyright dinámico y enlace "Volver arriba ↑" | Sí (global) |

---

## 3. Sistema visual identificado

### Paleta de colores (`:root`)

- `--bg`: `#07090f` (fondo principal)
- `--bg-2`: `#0b0f18` (fondo secundario / contenedores destacados)
- `--surface`: `rgba(255, 255, 255, .035)`
- `--surface-2`: `rgba(255, 255, 255, .06)`
- `--line`: `rgba(255, 255, 255, .08)`
- `--line-2`: `rgba(255, 255, 255, .14)`
- `--text`: `#e8edf5`
- `--soft`: `#b9c2d0`
- `--muted`: `#8b95a7`
- `--accent`: `#66d1ff`
- `--accent-2`: `#8b9dff`
- `--gold`: `#d9b979`

### Tipografía y geometría

- **Familia tipográfica:** `Inter, "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif` (cero fuentes externas descargadas).
- **Base:** `400 16px / 1.7`, `-webkit-font-smoothing: antialiased`.
- **Escala de títulos:**
  - `h1`: `clamp(2.2rem, 5vw, 4.1rem)`, `line-height: 1.05`, `letter-spacing: -.04em`, `font-weight: 600`.
  - `h2`: `clamp(2rem, 4.8vw, 3.3rem)`, `line-height: 1.08`, `letter-spacing: -.035em`, `font-weight: 700`.
  - `h3`: `1.05rem` a `1.9rem` según contexto, `font-weight: 600`.
- **Contenedor principal:** `.wrap { width: min(1160px, 100% - 2.5rem); margin-inline: auto; }`.
- **Radios de borde:** `--radius: 20px` (tarjetas/paneles), `24px` (contacto), `16px` (asistente), `12px` (íconos y toggle), `6px` (botones), `999px` (badges y tags).
- **Tema:** modo oscuro único.

### Diseño responsivo

Breakpoints existentes: `920px`, `900px`, `820px`, `760px` (activación de menú móvil y colapso a 1 columna) y `420px`.

---

## 4. Funcionalidades existentes

1. **Header sticky reactivo al scroll:** agrega `.scrolled` cuando `window.scrollY > 8` (`passive: true`).
2. **Menú móvil accesible:** `.toggle` alterna `.open` en `#menu`, actualiza `aria-expanded` y `aria-label`, y se cierra automáticamente al seleccionar cualquier enlace.
3. **Animaciones de entrada (`.reveal`):** `IntersectionObserver` con `threshold: 0.12` y `rootMargin: '0px 0px -40px 0px'`, más soporte de `prefers-reduced-motion: reduce`.
4. **Efecto spotlight en tarjetas (`.card`):** actualiza `--mx` y `--my` en `pointermove`.
5. **Año dinámico:** actualiza `#year` con el año actual en cliente.
6. **Contacto con asistente (`#contact-assistant-btn`):** construye un `mailto:` ofuscado hacia `brucepacheco@muse.ai` con asunto y cuerpo precargados para *Filomeno Ramón*, acompañado de fallback `<noscript>`.

---

## 5. Problemas técnicos encontrados

1. **Peso excesivo de imágenes (10.76 MB totales):**
   - `assets/img/hero_imagen.png`: `1664×2496` px, **5.40 MB**, renderizado a `max-width: 390px`.
   - `assets/img/bp-bco.png`: `2048×2048` px, **5.36 MB**, renderizado a `60px` de alto en el header y cargado también como favicon.
2. **Rutas relativas acopladas a la raíz:** `assets/img/...` y anclas `#sobre-mi` no funcionan desde subrutas como `/blog/` o `/blog/[slug]/`.
3. **SEO técnico incompleto:** carece de `<link rel="canonical">`, `og:image`, `og:locale`, Twitter Cards, `robots.txt`, `sitemap.xml`, `404.html` y datos estructurados JSON-LD.
4. **Ausencia de `Contacto` en el menú móvil (`<= 760px`):** `.nav-cta` se oculta en móvil sin ofrecer enlace equivalente dentro de `#menu`.
5. **Dependencia de JS para `.reveal`:** las secciones nacen con `opacity: 0`; si JavaScript falla, no se muestran salvo con `prefers-reduced-motion`.
6. **Proporción declarada en `hero_imagen.png`:** `width="780" height="1140"` difiere ligeramente de la relación `2:3` real (`1664×2496` → `780×1170`).

---

## 6. Riesgos de integración

- **Regresión visual al separar HTML/CSS:** pérdida de especificidad o diferencias en espaciados/gradientes al extraer los estilos de `index.html`.
- **Ruptura de navegación entre `/` y `/blog/*`:** si los enlaces del header permanecen como `#seccion` en vez de `/#seccion`.
- **Ruptura del botón de asistente o animaciones:** si los selectores o el script no se cargan correctamente en la página principal.
- **Cambio de modelo de despliegue en GitHub Pages:** pasar de *Deploy from a branch* a *GitHub Actions* requiere actualizar la configuración del repositorio en GitHub una sola vez al fusionar en `main`.
- **Publicación accidental de borradores:** cualquier artículo `draft: true` debe excluirse en tiempo de compilación de rutas, listados, categorías, etiquetas, sitemap y RSS.

---

## 7. Elementos que deben conservarse

- Identidad visual completa (paleta oscura, tipografía del sistema, gradientes, bordes translúcidos, animaciones y radios).
- Todo el contenido real de Bruce Pacheco en `/` (trayectoria, áreas de experiencia, proyectos, certificaciones Microsoft reales y áreas en formación).
- Funcionalidad completa del asistente *Filomeno Ramón* y enlaces a GitHub, LinkedIn y X.
- Estándares de accesibilidad ya implementados (`.skip`, `:focus-visible`, ARIA, `prefers-reduced-motion`).

---

## 8. Recomendaciones justificadas

1. **Adoptar Astro (modo estático puro):** permite publicar artículos en Markdown con esquema validado (`src/content.config.ts` + Zod), cero JavaScript de framework en cliente, resaltado de código en build (Shiki), generación automática de sitemap/RSS y despliegue oficial en GitHub Pages (`withastro/action`).
2. **Optimizar las imágenes existentes con `astro:assets` y generar un favicon ligero:** reduce drásticamente el peso de 10.76 MB a decenas de KB sin alterar la apariencia visual.
3. **Normalizar rutas del header a `/#seccion` y agregar `Blog` (`/blog/`) y `Contacto` en móvil:** garantiza navegación coherente desde cualquier página y dispositivo.
4. **Mantener un artículo de prueba en modo `draft: true`:** permite validar el flujo editorial localmente sin publicar contenido ficticio en producción.
