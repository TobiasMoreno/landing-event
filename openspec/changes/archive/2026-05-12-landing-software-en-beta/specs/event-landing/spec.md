## ADDED Requirements

### Requirement: Landing single-page

El sistema SHALL servir una landing page de una sola página accesible en la ruta raíz (`/`) que renderice, en orden vertical, todas las secciones del evento.

#### Scenario: Carga inicial

- **WHEN** un visitante navega a `/`
- **THEN** se renderiza la landing completa con Hero, Qué es, Para quién, Formato, Próxima edición, Agenda, Speakers, Call for Speakers, Sponsors, Comunidad, FAQ y Footer

### Requirement: Sección Hero

La sección Hero SHALL mostrar el nombre del evento, el claim principal, el subclaim, dos CTAs ("Reservar mi lugar" y "Quiero ser speaker") y cuatro detalles rápidos (presencial en Córdoba, gratuito, cupos limitados, frecuencia).

#### Scenario: CTA principal

- **WHEN** el visitante hace click en "Reservar mi lugar" en el Hero
- **THEN** se abre `registrationUrl` en una nueva pestaña con `rel="noopener"`

#### Scenario: CTA secundario

- **WHEN** el visitante hace click en "Quiero ser speaker" en el Hero
- **THEN** se abre `speakerFormUrl` en una nueva pestaña

### Requirement: Sección Qué es

La sección SHALL explicar la propuesta del evento con un texto introductorio basado en el copy provisto, sin formularios ni CTAs.

#### Scenario: Visualización del copy

- **WHEN** el visitante llega a la sección
- **THEN** ve un encabezado y un párrafo explicativo legible con contraste WCAG AA

### Requirement: Sección Para quién es

La sección SHALL mostrar una grilla de cards con los perfiles destinatarios (Developers, QA/Testers, IA Engineers, Product Engineers, Estudiantes, Curiosos del mundo tech), cada uno con una breve descripción.

#### Scenario: Grilla responsive

- **WHEN** el visitante ve la sección en mobile (<640px)
- **THEN** las cards se apilan en una columna; en tablet en dos columnas; en desktop en tres columnas

### Requirement: Sección Formato del encuentro

La sección SHALL mostrar la estructura de las ~3 horas: recepción y apertura, primera charla, preguntas, break y networking, segunda charla, cierre; junto a la duración aproximada.

#### Scenario: Lectura del formato

- **WHEN** el visitante ve la sección
- **THEN** identifica los bloques en orden con tiempos relativos

### Requirement: Sección Próxima edición

La sección SHALL mostrar fecha, lugar, capacidad, modalidad y precio de la próxima edición desde la configuración, junto a un CTA "Reservar mi lugar" y el texto de cupos limitados.

#### Scenario: Datos mockeados

- **WHEN** la fecha en configuración es `"Próximamente"`
- **THEN** se muestra ese literal en lugar de un valor parseado

#### Scenario: Texto de cupos

- **WHEN** el visitante ve la sección
- **THEN** lee "Cupos limitados: entre 25 y 50 personas para mantener un espacio cómodo y participativo."

### Requirement: Sección Agenda

La sección SHALL mostrar una lista ordenada de bloques de agenda con hora y título, leyendo desde `agendaItems` en la configuración.

#### Scenario: Editar agenda

- **WHEN** un mantenedor agrega, elimina o reordena ítems en `agendaItems`
- **THEN** la sección refleja exactamente esos ítems en el orden definido

### Requirement: Sección Speakers

La sección SHALL mostrar tarjetas de speakers con nombre, rol, tema, bio y, si existe, un enlace a LinkedIn; leyendo desde `speakers` en la configuración.

#### Scenario: Speaker con LinkedIn

- **WHEN** un speaker tiene `linkedinUrl` definido
- **THEN** la card muestra un enlace accesible a LinkedIn que abre en nueva pestaña

#### Scenario: Speaker sin LinkedIn

- **WHEN** un speaker NO tiene `linkedinUrl`
- **THEN** la card omite el enlace sin mostrar un placeholder roto

#### Scenario: Placeholder de avatar

- **WHEN** no hay foto del speaker
- **THEN** se muestra un avatar con las iniciales del nombre sobre un gradiente

### Requirement: Sección Call for Speakers

La sección SHALL invitar a proponer charlas, listar temas sugeridos y exponer un CTA "Proponer una charla" que apunte a `speakerFormUrl`.

#### Scenario: CTA proponer charla

- **WHEN** el visitante hace click en "Proponer una charla"
- **THEN** se abre `speakerFormUrl` en nueva pestaña

### Requirement: Sección Sponsors

La sección SHALL explicar qué buscamos cubrir con sponsors y exponer un CTA "Quiero sponsorizar" que apunte a `sponsorContactUrl` (puede ser HTTP o `mailto:`).

#### Scenario: Sponsor con mailto

- **WHEN** `sponsorContactUrl` es `mailto:hola@ejemplo.com`
- **THEN** el CTA abre el cliente de correo del visitante

#### Scenario: Sponsor con URL HTTP

- **WHEN** `sponsorContactUrl` es una URL HTTPS
- **THEN** el CTA abre la URL en nueva pestaña con `rel="noopener"`

### Requirement: Sección Comunidad

La sección SHALL mostrar enlaces a Discord, LinkedIn e Instagram desde la configuración, con texto sobre la continuidad de la comunidad entre eventos.

#### Scenario: Enlaces de redes

- **WHEN** el visitante hace click en un ícono de red
- **THEN** se abre la URL configurada en nueva pestaña con `rel="noopener"`

### Requirement: Sección FAQ accesible

La sección SHALL mostrar preguntas frecuentes en un patrón colapsable nativo (`<details>`/`<summary>`) que cumple WCAG AA sin requerir JS.

#### Scenario: Expandir pregunta

- **WHEN** el visitante hace click o presiona Enter sobre una pregunta
- **THEN** se revela la respuesta sin perder el foco del elemento

#### Scenario: Navegación por teclado

- **WHEN** el visitante usa Tab para recorrer la FAQ
- **THEN** cada pregunta recibe foco visible y puede expandirse con teclado

### Requirement: Footer

El footer SHALL incluir el nombre del evento, una frase corta, los enlaces de comunidad y el año actual calculado dinámicamente.

#### Scenario: Año actual

- **WHEN** la página renderiza
- **THEN** el footer muestra el año actual obtenido en runtime (sin hardcodear)

### Requirement: Accesibilidad WCAG AA

La landing SHALL cumplir WCAG AA: contraste mínimo 4.5:1 para texto normal y 3:1 para texto grande, focus visible en todos los elementos interactivos, jerarquía de headings sin saltos (un único `<h1>` por página), atributos `alt` en imágenes informativas y `aria-label` solo donde el contenido textual no es suficiente.

#### Scenario: Auditoría AXE

- **WHEN** se corre AXE contra la landing en producción
- **THEN** no se reportan violaciones críticas ni serias

#### Scenario: Navegación por teclado completa

- **WHEN** un usuario recorre la página solo con teclado
- **THEN** puede activar todos los CTAs y enlaces, con focus indicator visible

### Requirement: Responsive mobile-first

La landing SHALL renderizar correctamente en viewports desde 320px hasta 1920px, sin scroll horizontal y manteniendo legibilidad y jerarquía visual.

#### Scenario: Mobile

- **WHEN** el viewport es ≤640px
- **THEN** las secciones se apilan en una columna y los textos mantienen tamaño legible (≥16px en body)

#### Scenario: Desktop

- **WHEN** el viewport es ≥1024px
- **THEN** las grillas multi-columna activan y el contenido se centra con ancho máximo controlado

### Requirement: SEO básico

La landing SHALL incluir `<title>`, `<meta name="description">`, atributo `lang="es"` en `<html>` y meta tags Open Graph (`og:title`, `og:description`, `og:type`, `og:locale`) consistentes con la configuración del evento.

#### Scenario: Compartir en redes

- **WHEN** la URL se pega en una red social que parsea OG
- **THEN** se muestra el título y la descripción del evento

### Requirement: Estética y tono visual

La landing SHALL aplicar una identidad visual oscura, minimalista, con acentos violeta/azul/verde y gradientes sutiles, sin animaciones que ignoren `prefers-reduced-motion`.

#### Scenario: Usuario con motion reducido

- **WHEN** el visitante tiene `prefers-reduced-motion: reduce` activado
- **THEN** las animaciones decorativas (fade-in, transiciones largas) se desactivan o se acortan a duración mínima
