import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span [class]="badgeClass()">{{ label() }}</span>
  `,
})
export class BadgeComponent {
  label = input.required<string>();
  color = input<'violet' | 'blue' | 'green' | 'default'>('default');

  protected badgeClass() {
    const base = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium';
    switch (this.color()) {
      case 'violet':
        return `${base} bg-[color-mix(in_srgb,var(--color-accent-violet)_15%,transparent)] text-[var(--color-accent-violet)]`;
      case 'blue':
        return `${base} bg-[color-mix(in_srgb,var(--color-accent-blue)_15%,transparent)] text-[var(--color-accent-blue)]`;
      case 'green':
        return `${base} bg-[color-mix(in_srgb,var(--color-accent-green)_15%,transparent)] text-[var(--color-accent-green)]`;
      default:
        return `${base} bg-[var(--color-surface-2)] text-[var(--color-muted)]`;
    }
  }
}
