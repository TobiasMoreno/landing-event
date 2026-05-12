import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-12 text-center">
      @if (eyebrow()) {
        <span class="inline-block mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent-violet)]">
          {{ eyebrow() }}
        </span>
      }
      <h2
        [id]="headingId() || null"
        class="text-3xl sm:text-4xl font-bold text-[var(--color-text)]"
      >{{ title() }}</h2>
      @if (subtitle()) {
        <p class="mt-4 text-lg text-[var(--color-muted)] max-w-2xl mx-auto">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  eyebrow = input<string>('');
  title = input.required<string>();
  subtitle = input<string>('');
  headingId = input<string>('');
}
