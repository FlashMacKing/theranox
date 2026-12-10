import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { SeoService } from '@core/seo/seo.service';
import { CtaBannerComponent } from '@shared/ui/cta-banner/cta-banner.component';
import { CommitmentsSectionComponent } from './commitments-section/commitments-section.component';
import { DivisionsShowcaseComponent } from './divisions-showcase/divisions-showcase.component';
import { DomainExplorerComponent } from './domain-explorer/domain-explorer.component';
import { HeroSectionComponent } from './hero-section/hero-section.component';
import { MarketsSectionComponent } from './markets-section/markets-section.component';
import { ProcessSectionComponent } from './process-section/process-section.component';
import { StatsBandComponent } from './stats-band/stats-band.component';

/** Home page: a pure composition of self-contained sections. */
@Component({
  selector: 'tx-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    StatsBandComponent,
    DivisionsShowcaseComponent,
    DomainExplorerComponent,
    CommitmentsSectionComponent,
    ProcessSectionComponent,
    MarketsSectionComponent,
    CtaBannerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <tx-hero-section />
    <tx-stats-band />
    <tx-divisions-showcase />
    <tx-domain-explorer />
    <tx-commitments-section />
    @defer (on viewport) {
      <tx-process-section />
      <tx-markets-section />
    } @placeholder {
      <div style="min-height: 60vh"></div>
    }
    <tx-cta-banner />
  `,
})
export class HomePageComponent {
  constructor() {
    const t = inject(I18nService).t;
    const seo = inject(SeoService);
    effect(() => seo.update(t().seo.home, t().seo.homeDescription));
  }
}
