# Software en Beta

Landing page del evento técnico presencial en Córdoba. Construida con Angular 21 + Tailwind v4.

## Cómo configurar el contenido

Todo el contenido editable está en un único archivo:

```
src/app/core/config/event.config.ts
```

### Cambiar la URL de inscripción

```ts
registrationUrl: 'https://tu-url-de-registro.com',
```

### Cambiar speakers

```ts
speakers: [
  {
    name: 'Jane Doe',
    role: 'Senior Backend Engineer',
    topic: 'Distributed systems en producción',
    bio: 'Trabaja en X, anteriormente en Y. Apasionada por...',
    linkedinUrl: 'https://linkedin.com/in/janedoe', // opcional
  },
],
```

### Cambiar la agenda

```ts
agendaItems: [
  { time: '18:00', title: 'Apertura de puertas' },
  { time: '18:30', title: 'Primera charla: ...' },
  // ...
],
```

### Cambiar links de comunidad y contacto

```ts
discordUrl: 'https://discord.gg/tu-servidor',
linkedinUrl: 'https://linkedin.com/company/tu-pagina',
instagramUrl: 'https://instagram.com/tu-cuenta',
speakerFormUrl: 'https://forms.tu-formulario.com',
sponsorContactUrl: 'mailto:hola@tu-dominio.com', // o una URL HTTPS
```

## Desarrollo local

```bash
npm install
ng serve
```

## Build para producción

```bash
ng build
```

El output queda en `dist/landing-event/browser/`. Deployable directo a Netlify, Vercel o GitHub Pages.

## Qué falta para v2

- **Analytics**: Integrar Plausible o GoatCounter para medir visitas y clicks en CTAs.
- **Imágenes reales**: Reemplazar avatares de iniciales con fotos de speakers. Usar `NgOptimizedImage` de Angular.
- **OG image real**: Crear `public/og-image.png` (1200×630px) con la identidad visual del evento.
- **JSON-LD**: Añadir schema de tipo `Event` para mejor SEO en buscadores que soportan rich results.
- **i18n**: Si el evento crece, agregar soporte multilenguaje con `@angular/localize`.
- **Fecha real**: Cuando se confirme la fecha, actualizar `nextEventDate` en la config.
