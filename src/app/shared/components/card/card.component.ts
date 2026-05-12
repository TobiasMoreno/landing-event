import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 transition-colors duration-200 hover:border-[var(--color-accent-violet)]/40">
      <ng-content />
    </div>
  `,
})
export class CardComponent {}
