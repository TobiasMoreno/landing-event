## ADDED Requirements

### Requirement: Configuración central del evento

El sistema SHALL exponer un único punto de configuración tipado que contenga todos los datos editables del evento (nombre, claims, ubicación, capacidad, precio, URLs externas, agenda, speakers y FAQ), de modo que actualizar contenido NO requiera modificar componentes.

#### Scenario: Editar nombre del evento

- **WHEN** un mantenedor cambia `eventName` en `src/app/core/config/event.config.ts` de "Software en Beta" a otro valor
- **THEN** todos los componentes que muestran el nombre del evento (hero, footer, meta tags) reflejan el nuevo valor sin más cambios de código

#### Scenario: Editar URL de inscripción

- **WHEN** un mantenedor cambia `registrationUrl` en el archivo de configuración
- **THEN** todos los CTAs "Reservar mi lugar" apuntan a la nueva URL

#### Scenario: Configuración tipada

- **WHEN** un desarrollador intenta omitir un campo requerido o asignar un tipo incorrecto en `event.config.ts`
- **THEN** el compilador TypeScript reporta un error de tipos

### Requirement: Campos de configuración requeridos

La configuración SHALL incluir, como mínimo, los siguientes campos: `eventName`, `eventClaim`, `eventDescription`, `location`, `frequency`, `capacity`, `price`, `registrationUrl`, `speakerFormUrl`, `sponsorContactUrl`, `discordUrl`, `linkedinUrl`, `instagramUrl`, `agendaItems` (lista ordenada con `time` y `title`), `speakers` (lista con `name`, `role`, `topic`, `bio` y `linkedinUrl` opcional), y `faqItems` (lista con `question` y `answer`).

#### Scenario: Faltan campos requeridos

- **WHEN** un desarrollador omite un campo requerido al construir el objeto de configuración
- **THEN** TypeScript marca error de compilación e indica el campo faltante

#### Scenario: Speaker sin LinkedIn

- **WHEN** un speaker se define sin `linkedinUrl`
- **THEN** la configuración valida correctamente y la UI omite el enlace en lugar de mostrarlo roto

### Requirement: Inyección de configuración

El sistema SHALL exponer la configuración tanto como import directo como mediante un `InjectionToken<EventConfig>` provisto en el `ApplicationConfig`, permitiendo override en tests.

#### Scenario: Componente consume configuración

- **WHEN** un componente inyecta el token `EVENT_CONFIG` con `inject(EVENT_CONFIG)`
- **THEN** recibe el objeto de configuración tipado

#### Scenario: Override en tests

- **WHEN** un test provee un valor alternativo para `EVENT_CONFIG`
- **THEN** el componente bajo test usa los datos del mock en lugar de la configuración real
