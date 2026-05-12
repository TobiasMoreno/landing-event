import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-cta-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="href()"
      [class]="buttonClass()"
      [target]="targetAttr()"
      [attr.rel]="relAttr()"
    >{{ label() }}</a>
  `,
})
export class CtaButtonComponent {
  href = input.required<string>();
  label = input.required<string>();
  variant = input<'primary' | 'secondary'>('primary');
  external = input<boolean>(true);

  protected isExternalLink = computed(
    () => this.external() && !this.href().startsWith('mailto:'),
  );

  protected targetAttr = computed(() => (this.isExternalLink() ? '_blank' : null));
  protected relAttr = computed(() => (this.isExternalLink() ? 'noopener noreferrer' : null));

  protected buttonClass = computed(() => {
    const base =
      'inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-violet)]';
    if (this.variant() === 'primary') {
      return `${base} bg-[var(--color-accent-violet)] text-white hover:opacity-90 active:scale-95`;
    }
    return `${base} border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent-violet)] hover:text-[var(--color-accent-violet)] active:scale-95`;
  });
}
