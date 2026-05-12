import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-about-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  template: `
    <section class="py-24 px-4 bg-[var(--color-surface)]" aria-labelledby="about-heading">
      <div class="max-w-3xl mx-auto text-center">
        <app-section-header
          headingId="about-heading"
          eyebrow="Qué es"
          title="Un evento hecho por la comunidad"
          subtitle=""
        />
        <p class="text-lg text-[var(--color-muted)] leading-relaxed">
          {{ config.eventDescription }}
        </p>
      </div>
    </section>
  `,
})
export class AboutSectionComponent {
  protected config = inject(EVENT_CONFIG);
}
