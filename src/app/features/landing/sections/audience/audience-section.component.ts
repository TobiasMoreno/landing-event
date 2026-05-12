import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { CardComponent } from '../../../../shared/components/card/card.component';

interface AudienceProfile {
  icon: string;
  label: string;
  description: string;
}

@Component({
  selector: 'app-audience-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent, CardComponent],
  template: `
    <section class="py-24 px-4" aria-labelledby="audience-heading">
      <div class="max-w-5xl mx-auto">
        <app-section-header
          headingId="audience-heading"
          eyebrow="Para quién es"
          title="Si hacés software, es para vos"
          subtitle="No importa el seniority ni el stack. Importa la curiosidad."
        />
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (profile of profiles; track profile.label) {
            <app-card>
              <div class="flex items-start gap-4">
                <span class="text-3xl" role="img" [attr.aria-label]="profile.label">{{ profile.icon }}</span>
                <div>
                  <h3 class="font-semibold text-[var(--color-text)] mb-1">{{ profile.label }}</h3>
                  <p class="text-sm text-[var(--color-muted)]">{{ profile.description }}</p>
                </div>
              </div>
            </app-card>
          }
        </div>
      </div>
    </section>
  `,
})
export class AudienceSectionComponent {
  protected profiles: AudienceProfile[] = [
    {
      icon: '💻',
      label: 'Developers',
      description: 'Frontend, backend, fullstack — cualquier stack, todos los niveles.',
    },
    {
      icon: '🔍',
      label: 'QA / Testers',
      description: 'Calidad del software como disciplina técnica, no como afterthought.',
    },
    {
      icon: '🤖',
      label: 'IA Engineers',
      description: 'Quienes aplican IA a problemas reales, más allá del hype.',
    },
    {
      icon: '📦',
      label: 'Product Engineers',
      description: 'Los que piensan el producto y también ejecutan en código.',
    },
    {
      icon: '🎓',
      label: 'Estudiantes',
      description: 'Aprender en comunidad, de quienes ya están construyendo cosas.',
    },
    {
      icon: '🌐',
      label: 'Curiosos del tech',
      description: 'Cualquier persona que le interese entender cómo se hace software.',
    },
  ];
}
