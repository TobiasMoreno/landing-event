## Why

Estamos organizando "Software en Beta", un evento técnico presencial en Córdoba con frecuencia bimestral. Necesitamos una landing page MVP que comunique la propuesta, capte inscripciones a una URL externa (Luma/Forms/Tally) y valide el interés inicial de la comunidad antes de invertir en backend o branding más elaborado.

Hoy el proyecto Angular está vacío (scaffold por defecto) y no hay landing publicable. Sin esto no podemos difundir la primera edición.

## What Changes

- Crear una landing single-page con 12 secciones: Hero, Qué es, Para quién, Formato, Próxima edición, Agenda, Speakers, Call for Speakers, Sponsors, Comunidad, FAQ y Footer.
- Introducir un archivo central `event.config.ts` con todos los textos, URLs externas, agenda, speakers y FAQ — editable sin tocar componentes.
- CTAs apuntan a URLs externas configurables (registrationUrl, speakerFormUrl, sponsorContactUrl, redes). **Sin backend ni formularios propios.**
- Stack: Angular 21 standalone components, signals, `ChangeDetectionStrategy.OnPush`, Tailwind v4 (ya instalado).
- Estética minimalista, fondo oscuro, acentos violeta/azul/verde, responsive mobile-first, accesibilidad WCAG AA, SEO básico (meta tags, semantic HTML).
- Deployable estático en Netlify/Vercel/GitHub Pages.

## Capabilities

### New Capabilities
- `event-landing`: Landing page pública de presentación del evento, con todas sus secciones de contenido y CTAs.
- `event-config`: Capa de configuración centralizada (nombre del evento, claims, URLs externas, agenda, speakers, FAQ) consumible por los componentes vía un servicio o token.

### Modified Capabilities
<!-- ninguna -->

## Impact

- **Código nuevo**: `src/app/core/config/`, `src/app/shared/components/`, `src/app/features/landing/` y subcomponentes de sección.
- **Modificado**: `src/app/app.ts`, `src/app/app.routes.ts`, `src/index.html` (meta tags SEO), `src/styles.css` (directivas Tailwind, tema oscuro).
- **Dependencias**: ninguna nueva (Tailwind v4 ya está). No se agregan librerías de animación ni UI kit.
- **Deploy**: build estático; sin variables de entorno requeridas para MVP.
