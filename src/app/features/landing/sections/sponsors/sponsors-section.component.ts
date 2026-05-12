import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { CtaButtonComponent } from '../../../../shared/components/cta-button/cta-button.component';

@Component({
  selector: 'app-sponsors-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, CtaButtonComponent],
  template: `
    <section class="py-24 px-4" aria-labelledby="sponsors-heading">
      <div class="max-w-3xl mx-auto text-center">
        <app-section-header
          headingId="sponsors-heading"
          eyebrow="Sponsors"
          title="Hacelo posible con nosotros"
          subtitle="El evento es gratuito porque contamos con el apoyo de empresas que creen en la comunidad tech."
        />

        <p class="text-[var(--color-muted)] mb-8">
          Con tu sponsoreo ayudás a cubrir el venue, catering, materiales y la difusión. A cambio, tu marca aparece frente a profesionales tech de Córdoba que valoran quién apuesta por la comunidad.
        </p>

        <ul class="space-y-3 mb-10 text-left inline-block" aria-label="Qué cubre el sponsoreo">
          @for (item of coverage; track item) {
            <li class="flex items-center gap-3 text-[var(--color-muted)]">
              <svg class="w-5 h-5 text-[var(--color-accent-green)] shrink-0" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <span>{{ item }}</span>
            </li>
          }
        </ul>

        <div class="flex justify-center">
          <app-cta-button
            [href]="config.sponsorContactUrl"
            label="Quiero sponsorizar"
            variant="primary"
            [external]="isExternalSponsor()"
          />
        </div>
      </div>
    </section>
  `,
})
export class SponsorsSectionComponent {
  protected config = inject(EVENT_CONFIG);

  protected isExternalSponsor = computed(
    () => !this.config.sponsorContactUrl.startsWith('mailto:'),
  );

  protected coverage = [
    'Venue y logística del evento',
    'Catering para los asistentes',
    'Materiales de bienvenida',
    'Difusión en redes y comunidad',
    'Visibilidad en el sitio y en el evento',
  ];
}
