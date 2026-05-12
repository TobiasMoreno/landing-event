import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-faq-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  template: `
    <section class="py-24 px-4" aria-labelledby="faq-heading">
      <div class="max-w-2xl mx-auto">
        <app-section-header
          headingId="faq-heading"
          eyebrow="FAQ"
          title="Preguntas frecuentes"
          subtitle=""
        />
        <dl class="space-y-3">
          @for (item of config.faqItems; track item.question) {
            <details class="group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden">
              <summary
                class="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer font-medium text-[var(--color-text)] hover:text-[var(--color-accent-violet)] transition-colors list-none"
              >
                <dt>{{ item.question }}</dt>
                <svg
                  class="w-5 h-5 shrink-0 text-[var(--color-muted)] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </summary>
              <dd class="px-6 pb-4 text-[var(--color-muted)] leading-relaxed border-t border-[var(--color-border)] pt-4">
                {{ item.answer }}
              </dd>
            </details>
          }
        </dl>
      </div>
    </section>
  `,
})
export class FaqSectionComponent {
  protected config = inject(EVENT_CONFIG);
}
