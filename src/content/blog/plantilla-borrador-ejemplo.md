---
title: "Plantilla de artículo técnico (borrador de referencia)"
description: "Plantilla interna en modo borrador para validar formato, tipografía, bloques de código y metadatos antes de publicar artículos reales."
publishedAt: 2026-12-11
updatedAt: 2026-12-11
category: "Infraestructura"
tags:
  - Plantilla
  - Markdown
  - Documentación
draft: true
featured: false
---

> **Nota:** Este archivo tiene `draft: true` en su frontmatter. Solo es visible en modo desarrollo local (`npm run dev`) y **se excluye automáticamente** de la compilación de producción (`npm run build`), del sitemap y del feed RSS.

## Propósito de esta plantilla

Este borrador sirve como referencia rápida de los elementos editoriales soportados por el blog técnico: encabezados jerárquicos, párrafos de lectura cómoda, listas, citas, tablas y bloques de código con resaltado de sintaxis.

### Ejemplo de bloque de código (PowerShell)

```powershell
# Verificación básica de estado de servicios en Windows Server
Get-Service -Name W32Time, WinRM | Format-Table Name, Status, StartType -AutoSize
```

### Ejemplo de bloque de código (Bash)

```bash
# Comprobación de uso de disco y memoria en un servidor Linux
df -h --total
free -h
```

## Referencias oficiales

- [Documentación de Astro](https://docs.astro.build/)
- [Microsoft Learn](https://learn.microsoft.com/es-mx/)
