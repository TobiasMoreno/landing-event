import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EVENT_CONFIG } from '../../../../core/config/event-config.token';
import { CtaButtonComponent } from '../../../../shared/components/cta-button/cta-button.component';

@Component({
  selector: 'app-hero-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CtaButtonComponent],
  templateUrl: './hero-section.component.html',
})
export class HeroSectionComponent {
  protected config = inject(EVENT_CONFIG);
}
