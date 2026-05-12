import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { EVENT_CONFIG } from '../../core/config/event-config.token';
import { HeroSectionComponent } from './sections/hero/hero-section.component';
import { AboutSectionComponent } from './sections/about/about-section.component';
import { AudienceSectionComponent } from './sections/audience/audience-section.component';
import { FormatSectionComponent } from './sections/format/format-section.component';
import { NextEventSectionComponent } from './sections/next-event/next-event-section.component';
import { AgendaSectionComponent } from './sections/agenda/agenda-section.component';
import { SpeakersSectionComponent } from './sections/speakers/speakers-section.component';
import { CallForSpeakersSectionComponent } from './sections/call-for-speakers/call-for-speakers-section.component';
import { SponsorsSectionComponent } from './sections/sponsors/sponsors-section.component';
import { CommunitySectionComponent } from './sections/community/community-section.component';
import { FaqSectionComponent } from './sections/faq/faq-section.component';
import { SiteFooterComponent } from './sections/site-footer/site-footer.component';

@Component({
  selector: 'app-landing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    AudienceSectionComponent,
    FormatSectionComponent,
    NextEventSectionComponent,
    AgendaSectionComponent,
    SpeakersSectionComponent,
    CallForSpeakersSectionComponent,
    SponsorsSectionComponent,
    CommunitySectionComponent,
    FaqSectionComponent,
    SiteFooterComponent,
  ],
  templateUrl: './landing-page.component.html',
})
export class LandingPageComponent implements OnInit {
  private config = inject(EVENT_CONFIG);
  private title = inject(Title);
  private meta = inject(Meta);

  ngOnInit(): void {
    const pageTitle = `${this.config.eventName} — Encuentros técnicos en Córdoba`;
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: this.config.eventDescription.slice(0, 160) });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.config.eventDescription.slice(0, 200) });
  }
}
