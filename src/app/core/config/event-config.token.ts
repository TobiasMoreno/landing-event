import { InjectionToken } from '@angular/core';
import type { EventConfig } from './event-config.types';

export const EVENT_CONFIG = new InjectionToken<EventConfig>('EVENT_CONFIG');
