import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EMPTY_FILTER, filterEntries } from '@core/catalog/catalog-search';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { SeoService } from '@core/seo/seo.service';
import { DomainTileComponent } from '@shared/catalog/domain-tile/domain-tile.component';
import { ProductCardComponent } from '@shared/catalog/product-card/product-card.component';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { Crumb } from '@shared/ui/breadcrumb/breadcrumb.component';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { CtaBannerComponent } from '@shared/ui/cta-banner/cta-banner.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeroComponent } from '@shared/ui/page-hero/page-hero.component';
import { SearchFieldComponent } from '@shared/ui/search-field/search-field.component';
import { ApplicationsListComponent } from './applications-list/applications-list.component';

@Component({
  selector: 'tx-domain-page',
  standalone: true,
  imports: [
    RouterLink,
    LocalizePipe,
    PageHeroComponent,
    ProductCardComponent,
    DomainTileComponent,
    SearchFieldComponent,
    EmptyStateComponent,
    ApplicationsListComponent,
    CtaBannerComponent,
    ButtonComponent,
    IconComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './domain-page.component.html',
  styleUrl: './domain-page.component.scss',
})
export class DomainPageComponent {
  /** Bound from the `:domainSlug` route parameter (existence guaranteed by guard). */
  readonly domainSlug = input.required<string>();

  private readonly catalog = inject(CatalogStore);
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;

  /** Product slug targeted by the URL fragment (e.g. from the command palette). */
  protected readonly highlighted = toSignal(inject(ActivatedRoute).fragment, { initialValue: null });
  protected readonly query = signal('');

  protected readonly domain = computed(() => this.catalog.domain(this.domainSlug()));
  protected readonly division = computed(() => {
    const domain = this.domain();
    return domain ? this.catalog.division(domain.divisionId) : undefined;
  });

  private readonly domainEntries = computed(() =>
    this.catalog.entries().filter((e) => e.domain.slug === this.domainSlug()),
  );

  protected readonly entries = computed(() =>
    filterEntries(this.domainEntries(), { ...EMPTY_FILTER, query: this.query() }),
  );

  protected readonly related = computed(() => {
    const domain = this.domain();
    return domain ? this.catalog.domainsOf(domain.divisionId).filter((d) => d.slug !== domain.slug) : [];
  });

  protected readonly crumbs = computed<readonly Crumb[]>(() => {
    const division = this.division();
    const domain = this.domain();
    return [
      { label: this.t().nav.home, link: '/' },
      ...(division ? [{ label: this.i18n.localize(division.shortTitle), link: ['/divisions', division.id] }] : []),
      { label: domain ? this.i18n.localize(domain.name) : '' },
    ];
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const domain = this.domain();
      if (domain) seo.update(this.i18n.localize(domain.name), this.i18n.localize(domain.summary));
    });
    // Reset the filter when navigating between domains (component is reused by the router).
    effect(() => {
      this.domainSlug();
      this.query.set('');
    }, { allowSignalWrites: true });
  }

  /** Position of the product inside its domain, stable regardless of filtering. */
  protected positionOf(productSlug: string): number {
    return this.domain()?.products.findIndex((p) => p.slug === productSlug) ?? 0;
  }
}
