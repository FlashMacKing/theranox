import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { SeoService } from '@core/seo/seo.service';
import { CtaBannerComponent } from '@shared/ui/cta-banner/cta-banner.component';
import { CommitmentsSectionComponent } from './commitments-section/commitments-section.component';
import { DivisionsShowcaseComponent } from './divisions-showcase/divisions-showcase.component';
import { FeaturedProductsSectionComponent } from './featured-products/featured-products-section.component';
import { HeroSectionComponent } from './hero-section/hero-section.component';

/**
 * Home page, kept deliberately short so visitors focus on one thing at a time:
 * what we do → what we sell → where to go → why trust us → one clear next step.
 */
@Component({
  selector: 'tx-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    FeaturedProductsSectionComponent,
    DivisionsShowcaseComponent,
    CommitmentsSectionComponent,
    CtaBannerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <tx-hero-section />
    <tx-featured-products-section />
    <tx-divisions-showcase />
    <!-- Three benefits: tailored solutions, system integration, technical assistance. -->
    <tx-commitments-section [pick]="[1, 3, 4]" />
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
