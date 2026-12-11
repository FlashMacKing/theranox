import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { SeoService } from '@core/seo/seo.service';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { Crumb } from '@shared/ui/breadcrumb/breadcrumb.component';
import { CtaBannerComponent } from '@shared/ui/cta-banner/cta-banner.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeroComponent } from '@shared/ui/page-hero/page-hero.component';
import { CommitmentsSectionComponent } from '@features/home/commitments-section/commitments-section.component';
import { MarketsSectionComponent } from '@features/home/markets-section/markets-section.component';
import { ProcessSectionComponent } from '@features/home/process-section/process-section.component';

@Component({
  selector: 'tx-about-page',
  standalone: true,
  imports: [
    LocalizePipe,
    PageHeroComponent,
    CommitmentsSectionComponent,
    MarketsSectionComponent,
    ProcessSectionComponent,
    CtaBannerComponent,
    IconComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
})
export class AboutPageComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly catalog = inject(CatalogStore);

  protected readonly crumbs = computed<readonly Crumb[]>(() => [
    { label: this.t().nav.home, link: '/' },
    { label: this.t().nav.about },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.update(this.t().seo.about, this.t().about.lead));
  }
}
