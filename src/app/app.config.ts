import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { EVENT_CONFIG } from './core/config/event-config.token';
import { eventConfig } from './core/config/event.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: EVENT_CONFIG, useValue: eventConfig },
  ],
};
