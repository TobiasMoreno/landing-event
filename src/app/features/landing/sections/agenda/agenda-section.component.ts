import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-agenda-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  template: `
    <section class="py-24 px-4 bg-[var(--color-surface)]" aria-labelledby="agenda-heading">
      <div class="max-w-2xl mx-auto">
        <app-section-header
          headingId="agenda-heading"
          eyebrow="Agenda"
          title="El programa del día"
          subtitle="Horarios aproximados — la dinámica del evento puede ajustarlos levemente."
        />
        <ol class="space-y-4" aria-label="Agenda del evento">
          @for (item of config.agendaItems; track item.time) {
            <li class="flex items-center gap-4 bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl px-5 py-4">
              <time class="text-sm font-mono font-semibold text-[var(--color-accent-violet)] shrink-0 w-12" [attr.datetime]="item.time">
                {{ item.time }}
              </time>
              <div class="w-px h-8 bg-[var(--color-border)]" aria-hidden="true"></div>
              <span class="text-[var(--color-text)] font-medium">{{ item.title }}</span>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class AgendaSectionComponent {
  protected config = inject(EVENT_CONFIG);
}
