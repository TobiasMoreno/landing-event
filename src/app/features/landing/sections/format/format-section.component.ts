import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';

interface FormatBlock {
  duration: string;
  title: string;
  description: string;
  accent: string;
}

@Component({
  selector: 'app-format-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeaderComponent],
  template: `
    <section class="py-24 px-4 bg-[var(--color-surface)]" aria-labelledby="format-heading">
      <div class="max-w-3xl mx-auto">
        <app-section-header
          headingId="format-heading"
          eyebrow="Formato"
          title="~3 horas bien aprovechadas"
          subtitle="Dos charlas técnicas, preguntas reales y tiempo para conectar con la comunidad."
        />
        <ol class="relative" aria-label="Bloques del encuentro">
          @for (block of blocks; track block.title; let last = $last) {
            <li class="flex gap-6 pb-8">
              <!-- Timeline line + dot -->
              <div class="flex flex-col items-center">
                <div class="w-4 h-4 rounded-full shrink-0 mt-1" [style.background]="block.accent" aria-hidden="true"></div>
                @if (!last) {
                  <div class="w-px flex-1 mt-2" style="background: var(--color-border)" aria-hidden="true"></div>
                }
              </div>
              <!-- Content -->
              <div class="pb-2">
                <span class="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider">{{ block.duration }}</span>
                <h3 class="text-lg font-semibold text-[var(--color-text)] mt-0.5">{{ block.title }}</h3>
                <p class="text-sm text-[var(--color-muted)] mt-1">{{ block.description }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class FormatSectionComponent {
  protected blocks: FormatBlock[] = [
    {
      duration: '15 min',
      title: 'Recepción y apertura',
      description: 'Llegada, registro y presentación del encuentro.',
      accent: 'var(--color-accent-blue)',
    },
    {
      duration: '40 min',
      title: 'Primera charla técnica',
      description: 'Una ponencia con experiencia real, enfocada en problemas concretos.',
      accent: 'var(--color-accent-violet)',
    },
    {
      duration: '20 min',
      title: 'Preguntas y debate',
      description: 'Espacio abierto para profundizar con el speaker.',
      accent: 'var(--color-accent-violet)',
    },
    {
      duration: '20 min',
      title: 'Break y networking',
      description: 'Pausa para charlar, conectar y tomar algo.',
      accent: 'var(--color-accent-green)',
    },
    {
      duration: '40 min',
      title: 'Segunda charla técnica',
      description: 'Otro ángulo, otra perspectiva, otro speaker.',
      accent: 'var(--color-accent-violet)',
    },
    {
      duration: '25 min',
      title: 'Cierre y más networking',
      description: 'Reflexiones finales y continuación informal de las conversaciones.',
      accent: 'var(--color-accent-blue)',
    },
  ];
}
