import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { CtaButtonComponent } from '../../../../shared/components/cta-button/cta-button.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-call-for-speakers-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, CtaButtonComponent, BadgeComponent],
  template: `
    <section class="py-24 px-4 bg-[var(--color-surface)]" aria-labelledby="cfp-heading">
      <div class="max-w-3xl mx-auto text-center">
        <app-section-header
          headingId="cfp-heading"
          eyebrow="Call for Speakers"
          title="¿Tenés algo que compartir?"
          subtitle="No hace falta ser experto mundial. Alcanza con haber aprendido algo que valga la pena contar."
        />

        <p class="text-[var(--color-muted)] mb-8">
          Buscamos charlas con experiencia real: arquitecturas que funcionaron (o no), herramientas que usás en producción, aprendizajes duros que ojalá alguien te hubiera contado antes.
        </p>

        <div class="mb-10">
          <h3 class="text-sm font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-4">Temas que nos interesan</h3>
          <div class="flex flex-wrap justify-center gap-2" role="list" aria-label="Temas sugeridos">
            @for (topic of suggestedTopics; track topic.label) {
              <div role="listitem">
                <app-badge [label]="topic.label" [color]="topic.color" />
              </div>
            }
          </div>
        </div>

        <app-cta-button
          [href]="config.speakerFormUrl"
          label="Proponer una charla"
          variant="primary"
        />
      </div>
    </section>
  `,
})
export class CallForSpeakersSectionComponent {
  protected config = inject(EVENT_CONFIG);

  protected suggestedTopics = [
    { label: 'Arquitectura de software', color: 'violet' as const },
    { label: 'Testing & QA', color: 'blue' as const },
    { label: 'IA aplicada', color: 'green' as const },
    { label: 'DevOps & infra', color: 'violet' as const },
    { label: 'Producto & ingeniería', color: 'blue' as const },
    { label: 'Performance', color: 'green' as const },
    { label: 'Carrera y equipo', color: 'violet' as const },
    { label: 'Seguridad', color: 'blue' as const },
    { label: 'Open source', color: 'green' as const },
  ];
}
