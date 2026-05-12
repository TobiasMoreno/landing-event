import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { CtaButtonComponent } from '../../../../shared/components/cta-button/cta-button.component';

interface EventDetail {
  label: string;
  value: string;
  icon: string;
}

@Component({
  selector: 'app-next-event-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, CtaButtonComponent],
  template: `
    <section class="py-24 px-4" aria-labelledby="next-event-heading">
      <div class="max-w-3xl mx-auto text-center">
        <app-section-header
          headingId="next-event-heading"
          eyebrow="Próxima edición"
          title="¿Cuándo es el próximo encuentro?"
          subtitle=""
        />
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          @for (detail of details(); track detail.label) {
            <div class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 text-center">
              <span class="text-2xl mb-2 block" aria-hidden="true">{{ detail.icon }}</span>
              <span class="text-xs text-[var(--color-muted)] uppercase tracking-wide block mb-1">{{ detail.label }}</span>
              <span class="font-semibold text-[var(--color-text)]">{{ detail.value }}</span>
            </div>
          }
        </div>
        <app-cta-button
          [href]="config.registrationUrl"
          label="Reservar mi lugar"
          variant="primary"
        />
        <p class="mt-6 text-sm text-[var(--color-muted)]">
          Cupos limitados: entre 25 y 50 personas para mantener un espacio cómodo y participativo.
        </p>
      </div>
    </section>
  `,
})
export class NextEventSectionComponent {
  protected config = inject(EVENT_CONFIG);

  protected details(): EventDetail[] {
    return [
      { label: 'Fecha', value: this.config.nextEventDate, icon: '📅' },
      { label: 'Modalidad', value: this.config.nextEventModalidad, icon: '📍' },
      { label: 'Lugar', value: this.config.location, icon: '🏙️' },
      { label: 'Capacidad', value: this.config.capacity, icon: '👥' },
      { label: 'Precio', value: this.config.price, icon: '🎟️' },
      { label: 'Duración', value: '~3 horas', icon: '⏱️' },
    ];
  }
}
