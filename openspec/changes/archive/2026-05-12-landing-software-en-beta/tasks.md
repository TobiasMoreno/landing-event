## 1. Setup base y tema

- [x] 1.1 Configurar Tailwind v4 en `src/styles.css` (`@import "tailwindcss"`, `@theme` con paleta dark + acentos violeta/azul/verde, tipografía base, focus-ring utility)
- [x] 1.2 Verificar postcss config para `@tailwindcss/postcss` (crear `postcss.config.js` o `.postcssrc.json` si no existe)
- [x] 1.3 Actualizar `src/index.html`: `lang="es"`, `<title>`, `<meta name="description">`, OG tags base, color-scheme dark
- [x] 1.4 Validar build con `ng build` (smoke test del setup Tailwind)

## 2. Configuración central

- [x] 2.1 Crear `src/app/core/config/event-config.types.ts` con interfaces `EventConfig`, `AgendaItem`, `Speaker`, `FaqItem`
- [x] 2.2 Crear `src/app/core/config/event.config.ts` con el objeto `eventConfig` completo (copy del README, URLs placeholder documentadas)
- [x] 2.3 Crear `src/app/core/config/event-config.token.ts` con `EVENT_CONFIG = new InjectionToken<EventConfig>('EVENT_CONFIG')`
- [x] 2.4 Proveer `EVENT_CONFIG` en `src/app/app.config.ts` usando `{ provide: EVENT_CONFIG, useValue: eventConfig }`

## 3. Componentes compartidos

- [x] 3.1 `shared/components/cta-button` con `input()` para `href`, `label`, `variant` ('primary' | 'secondary'), `external` (default true → agrega target/rel)
- [x] 3.2 `shared/components/section-header` con `eyebrow`, `title`, `subtitle` opcionales
- [x] 3.3 `shared/components/badge` simple para tags/perfiles
- [x] 3.4 `shared/components/card` contenedor base reutilizable (padding, borde sutil, hover state)

## 4. Layout y página

- [x] 4.1 Crear `features/landing/landing-page.component.{ts,html,css}` standalone con OnPush, que importa y compone todas las secciones
- [x] 4.2 Configurar `app.routes.ts`: ruta `''` que carga `LandingPageComponent`
- [x] 4.3 Reemplazar `src/app/app.html` para renderizar `<router-outlet />` limpio (sin scaffolding default)
- [x] 4.4 En `LandingPageComponent`, usar `inject(Title)` y `inject(Meta)` para sincronizar title/description/OG con `eventConfig`

## 5. Secciones

- [x] 5.1 `hero-section`: nombre, claim, subclaim, 2 CTAs, 4 detalles rápidos (badges/íconos), gradiente decorativo
- [x] 5.2 `about-section` ("Qué es"): encabezado + párrafo basado en el copy del README
- [x] 5.3 `audience-section` ("Para quién es"): grilla 1/2/3 columnas con cards de perfiles
- [x] 5.4 `format-section`: timeline vertical/horizontal con los 6 bloques + duración total
- [x] 5.5 `next-event-section`: datos clave (fecha, lugar, capacidad, modalidad, precio) + CTA + texto de cupos
- [x] 5.6 `agenda-section`: lista ordenada de `agendaItems` con hora y título
- [x] 5.7 `speakers-section`: cards con avatar de iniciales (gradiente), nombre, rol, tema, bio, LinkedIn opcional
- [x] 5.8 `call-for-speakers-section`: copy + chips de temas sugeridos + CTA "Proponer una charla"
- [x] 5.9 `sponsors-section`: copy + lista de qué se cubre + CTA "Quiero sponsorizar" (soporta mailto y http)
- [x] 5.10 `community-section`: tres `icon-link` (Discord, LinkedIn, Instagram) con SVG inline y `aria-label`
- [x] 5.11 `faq-section`: `<details>`/`<summary>` por cada FAQ item, iterado con `@for`
- [x] 5.12 `site-footer`: nombre, frase, redes, año actual (`new Date().getFullYear()` computado en el componente, no en template)

## 6. Accesibilidad y responsive

- [x] 6.1 Revisar jerarquía de headings: solo un `<h1>` (en Hero), `<h2>` por sección
- [x] 6.2 Agregar `aria-label` a links de redes y a CTAs cuyo texto no sea autoexplicativo
- [x] 6.3 Verificar contraste de paleta (texto sobre fondo dark, sobre gradientes) — ajustar si <4.5:1
- [x] 6.4 Agregar `focus-visible` ring consistente en todos los interactivos
- [x] 6.5 Implementar `@media (prefers-reduced-motion: reduce)` para desactivar animaciones decorativas
- [x] 6.6 Probar layout en 320px, 640px, 768px, 1024px, 1440px

## 7. SEO y meta

- [x] 7.1 Sincronizar `<title>` y `<meta>` desde `eventConfig` en `LandingPageComponent`
- [x] 7.2 (Opcional) Agregar JSON-LD `Event` schema usando un signal serializado a `<script type="application/ld+json">`
- [x] 7.3 Crear `public/og-image.png` placeholder (o documentar que falta) y referenciarlo en `og:image`

## 8. Limpieza y documentación

- [x] 8.1 Eliminar contenido scaffolding default de `app.ts`/`app.html`/`app.css` que ya no se use
- [x] 8.2 Actualizar `README.md` (o crear `docs/CONFIG.md`) con instrucciones de cómo cambiar: URL de inscripción, speakers, agenda, links de comunidad
- [x] 8.3 Documentar "qué falta para v2" (analytics, imágenes reales, JSON-LD, i18n)
- [x] 8.4 Correr `ng build` y verificar bundle limpio (sin warnings críticos)

## 9. Verificación final

- [x] 9.1 Smoke test con `ng serve`: recorrer la página y validar cada CTA (apunta a URL configurada, abre en nueva pestaña)
- [x] 9.2 Auditoría manual de accesibilidad: navegación 100% por teclado, focus visible en todos los pasos
- [x] 9.3 (Si hay extensión disponible) Pasar AXE y resolver violaciones críticas/serias
- [x] 9.4 Verificar que cambiar un valor en `event.config.ts` se refleja inmediatamente sin tocar componentes
