## Context

El proyecto es un scaffold limpio de Angular 21 con Tailwind v4 ya configurado en devDependencies. No hay rutas más allá del `app.routes.ts` vacío, ni componentes propios. Los organizadores son dos personas y el evento se quiere validar como MVP — por lo tanto, la landing debe ser estática, sin backend, sin auth y sin formularios propios.

Restricciones del CLAUDE.md del proyecto: standalone components (sin `standalone: true` explícito en v20+), signals para estado, `inject()` en lugar de constructor injection, `OnPush` siempre, sin `ngClass`/`ngStyle`, control flow nativo (`@if`/`@for`), `host` object en vez de `@HostBinding/@HostListener`, accesibilidad WCAG AA y AXE-clean.

## Goals / Non-Goals

**Goals:**
- Landing single-page mantenible, con copy y datos editables desde un solo archivo de configuración.
- Estética premium pero cercana: oscura, minimalista, con acentos violeta/azul/verde y gradientes sutiles.
- Accesibilidad WCAG AA: contraste, focus visibles, jerarquía de headings correcta, ARIA solo donde aporta.
- SEO básico: title, meta description, Open Graph, lang="es", structured data opcional para el evento.
- Performance: bundle chico, sin librerías UI pesadas, imágenes optimizadas con `NgOptimizedImage` cuando aplique.
- Deployable estático en Netlify/Vercel/GitHub Pages (build con `ng build`).

**Non-Goals:**
- Backend propio, base de datos, autenticación o gestión de inscripciones internas.
- i18n (por ahora solo español-AR).
- Animaciones complejas, librerías como GSAP/Framer.
- CMS, panel admin, integraciones con servicios externos vía API (Luma/Tally se manejan solo con redirección por URL).
- Dark/light toggle: la identidad es dark por defecto.

## Decisions

### 1. Configuración centralizada como constante tipada, no service stateful
Crear `src/app/core/config/event.config.ts` que exporta un objeto `eventConfig: EventConfig` congelado (`as const` + tipo). Los componentes lo importan directamente o lo consumen mediante un `InjectionToken<EventConfig>` provisto en `app.config.ts`.

**Alternativa considerada:** Servicio con signals. Descartado porque el contenido es estático en build; un objeto inmutable es más simple y permite tree-shaking. Usaremos `InjectionToken` para facilitar testing/override.

### 2. Tailwind v4 con tema custom inline en `styles.css`
Tailwind v4 usa `@import "tailwindcss"` y `@theme` en CSS. Definir paleta (`--color-bg`, `--color-surface`, `--color-accent-violet`, `--color-accent-blue`, `--color-accent-green`, `--color-text`, `--color-muted`) en `src/styles.css`. Sin tailwind.config.js.

**Alternativa considerada:** SCSS custom. Descartado, Tailwind ya está instalado y reduce CSS a escribir.

### 3. Estructura por features
```
src/app/
  core/
    config/event.config.ts
    config/event-config.token.ts        (InjectionToken)
    config/event-config.types.ts
  shared/components/
    section-header/                     (eyebrow + title + subtitle)
    cta-button/                         (variant: primary | secondary)
    badge/
    card/
    icon-link/                          (link a redes con icono SVG inline)
  features/landing/
    landing-page.component.{ts,html,css}
    sections/
      hero/
      about/
      audience/
      format/
      next-event/
      agenda/
      speakers/
      call-for-speakers/
      sponsors/
      community/
      faq/
      site-footer/
```

Una sola ruta `''` que carga `LandingPageComponent`. Sin lazy loading (innecesario para una página única).

### 4. CTAs y enlaces externos
- Botones que llevan a URL externa: `<a [href]="...">` con `target="_blank" rel="noopener"`.
- Soporte de `mailto:` para `sponsorContactUrl` si se configura así.
- Sin tracking analytics en MVP (decisión explícita; se puede sumar luego).

### 5. FAQ accesible
Usar `<details>`/`<summary>` nativos. Accesibles por defecto, sin JS, sin estado.

**Alternativa:** componente acordeón con signals + ARIA. Descartado por simplicidad y porque `<details>` cumple AA.

### 6. SEO
- `index.html`: `<html lang="es">`, `<title>`, `<meta name="description">`, OG tags (`og:title`, `og:description`, `og:type=website`, `og:locale=es_AR`).
- `LandingPageComponent` puede usar `inject(Title)` y `Meta` para sincronizar con `eventConfig` en `ngOnInit` (defensa por si los meta del HTML quedan desactualizados).
- JSON-LD `Event` schema opcional — incluir como nice-to-have si queda tiempo.

### 7. Imágenes
Por ahora no hay imágenes reales de speakers/logos. Usar iniciales en avatares circulares con gradiente (CSS puro) como placeholder. Si en el futuro se agregan fotos, usar `NgOptimizedImage`.

### 8. Animaciones
Solo `transition` de Tailwind sobre `hover`/`focus` y un fade-in suave por sección al cargar. Sin IntersectionObserver complejo; CSS `@starting-style` o keyframes simples. Respetar `prefers-reduced-motion`.

## Risks / Trade-offs

- **Tailwind v4 es relativamente nuevo** → la sintaxis `@theme` puede tener gotchas. Mitigación: validar build temprano (primera tarea de implementación).
- **Sin analytics** → no sabremos cuántos vieron la landing vs. clickearon "Reservar". Mitigación: aceptable para MVP; agregar Plausible o GoatCounter en v2.
- **Datos hardcodeados en `event.config.ts`** → cada cambio de speakers/agenda requiere PR y redeploy. Mitigación: es exactamente lo que el usuario pidió; trade-off conocido del MVP.
- **`<details>` para FAQ no permite animación nativa fluida** → aceptable estéticamente; el resto de la página compensa.
- **Sin imágenes reales de speakers** → la sección puede sentirse vacía. Mitigación: copy y diseño de avatar con iniciales bien resuelto; queda fácil de upgradear.

## Migration Plan

No aplica (primera versión, sin estado previo a migrar). Despliegue: `ng build` → subir `dist/` a Netlify/Vercel. Rollback: revert del commit.

## Open Questions

- ¿Las URLs reales (Luma, Discord, etc.) están listas o quedan como `https://example.com` hasta que se confirmen? → asumir placeholders documentados en README final.
- ¿Quieren JSON-LD para SEO de evento desde v1 o esperar a tener fecha real? → marcar como tarea opcional.
