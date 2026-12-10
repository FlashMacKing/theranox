import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CatalogFilter, filterEntries } from '@core/catalog/catalog-search';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { DivisionId } from '@core/models/catalog.model';
import { SeoService } from '@core/seo/seo.service';
import { ProductCardComponent } from '@shared/catalog/product-card/product-card.component';
import { Crumb } from '@shared/ui/breadcrumb/breadcrumb.component';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { CtaBannerComponent } from '@shared/ui/cta-banner/cta-banner.component';
import { EmptyStateComponent } from '@shared/ui/empty-state/empty-state.component';
import { PageHeroComponent } from '@shared/ui/page-hero/page-hero.component';
import { SearchFieldComponent } from '@shared/ui/search-field/search-field.component';
import { CatalogFiltersComponent } from './catalog-filters/catalog-filters.component';

@Component({
  selector: 'tx-catalog-page',
  standalone: true,
  imports: [
    PageHeroComponent,
    SearchFieldComponent,
    CatalogFiltersComponent,
    ProductCardComponent,
    EmptyStateComponent,
    ButtonComponent,
    CtaBannerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog-page.component.html',
  styleUrl: './catalog-page.component.scss',
})
export class CatalogPageComponent {
  private readonly catalog = inject(CatalogStore);
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  protected readonly t = inject(I18nService).t;

  // Filter state is seeded from the URL once, then mirrored back with replaceState
  // (no router navigation → no scroll jump while typing).
  private readonly params = inject(ActivatedRoute).snapshot.queryParamMap;
  protected readonly query = signal(this.params.get('q') ?? '');
  protected readonly divisionId = signal<DivisionId | null>(this.validDivision(this.params.get('division')));
  protected readonly domainSlug = signal<string | null>(this.validDomain(this.params.get('domain')));

  private readonly filter = computed<CatalogFilter>(() => ({
    query: this.query(),
    divisionId: this.divisionId(),
    domainSlug: this.domainSlug(),
  }));

  protected readonly results = computed(() => filterEntries(this.catalog.entries(), this.filter()));
  protected readonly isFiltered = computed(() => !!(this.query() || this.divisionId() || this.domainSlug()));

  protected readonly crumbs = computed<readonly Crumb[]>(() => [
    { label: this.t().nav.home, link: '/' },
    { label: this.t().nav.catalog },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.update(this.t().seo.catalog, this.t().catalog.lead));
    effect(() => this.syncUrl(this.filter()));
  }

  protected selectDivision(divisionId: DivisionId | null): void {
    this.divisionId.set(divisionId);
    const domain = this.domainSlug() ? this.catalog.domain(this.domainSlug()!) : undefined;
    if (divisionId && domain && domain.divisionId !== divisionId) this.domainSlug.set(null);
  }

  protected selectDomain(slug: string | null): void {
    this.domainSlug.set(slug);
  }

  protected reset(): void {
    this.query.set('');
    this.divisionId.set(null);
    this.domainSlug.set(null);
  }

  protected positionOf(domainSlug: string, productSlug: string): number {
    return this.catalog.domain(domainSlug)?.products.findIndex((p) => p.slug === productSlug) ?? 0;
  }

  private syncUrl({ query, divisionId, domainSlug }: CatalogFilter): void {
    const tree = this.router.createUrlTree(['/catalog'], {
      queryParams: { q: query || null, division: divisionId, domain: domainSlug },
    });
    this.location.replaceState(this.router.serializeUrl(tree));
  }

  private validDivision(value: string | null): DivisionId | null {
    return value && this.catalog.division(value as DivisionId) ? (value as DivisionId) : null;
  }

  private validDomain(value: string | null): string | null {
    return value && this.catalog.domain(value) ? value : null;
  }
}
