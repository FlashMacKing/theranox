import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { DivisionId } from '@core/models/catalog.model';
import { SeoService } from '@core/seo/seo.service';
import { DomainTileComponent } from '@shared/catalog/domain-tile/domain-tile.component';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { Crumb } from '@shared/ui/breadcrumb/breadcrumb.component';
import { CtaBannerComponent } from '@shared/ui/cta-banner/cta-banner.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeroComponent } from '@shared/ui/page-hero/page-hero.component';

@Component({
  selector: 'tx-division-page',
  standalone: true,
  imports: [
    RouterLink,
    LocalizePipe,
    PageHeroComponent,
    DomainTileComponent,
    CtaBannerComponent,
    IconComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './division-page.component.html',
  styleUrl: './division-page.component.scss',
})
export class DivisionPageComponent {
  /** Bound from the `:divisionId` route parameter (existence guaranteed by guard). */
  readonly divisionId = input.required<DivisionId>();

  private readonly catalog = inject(CatalogStore);
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;

  protected readonly division = computed(() => this.catalog.division(this.divisionId()));
  protected readonly domains = computed(() => this.catalog.domainsOf(this.divisionId()));
  protected readonly familyCount = computed(() => this.catalog.familyCountOf(this.divisionId()));
  protected readonly otherDivisions = computed(() =>
    this.catalog.divisions().filter((d) => d.id !== this.divisionId()),
  );

  protected readonly crumbs = computed<readonly Crumb[]>(() => {
    const division = this.division();
    return [
      { label: this.t().nav.home, link: '/' },
      { label: this.t().nav.divisions },
      { label: division ? this.i18n.localize(division.shortTitle) : '' },
    ];
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const division = this.division();
      if (division) seo.update(this.i18n.localize(division.title), this.i18n.localize(division.description));
    });
  }
}
