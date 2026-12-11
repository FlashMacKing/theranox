import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { QuoteBasketService } from '@core/quote/quote-basket.service';
import { SeoService } from '@core/seo/seo.service';
import { COMPANY_INFO } from '@data/company.config';
import { ProductCardComponent } from '@shared/catalog/product-card/product-card.component';
import { QuoteToggleComponent } from '@shared/catalog/quote-toggle/quote-toggle.component';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { BreadcrumbComponent, Crumb } from '@shared/ui/breadcrumb/breadcrumb.component';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { CheckListComponent } from './check-list/check-list.component';
import { KeyFiguresComponent } from './key-figures/key-figures.component';
import { ProductGalleryComponent } from './product-gallery/product-gallery.component';
import { SpecTableComponent } from './spec-table/spec-table.component';
import { VariantExplorerComponent } from './variant-explorer/variant-explorer.component';

/** Full product sheet: gallery, key figures, overview, specifications, applications. */
@Component({
  selector: 'tx-product-page',
  standalone: true,
  imports: [
    RouterLink,
    LocalizePipe,
    BreadcrumbComponent,
    ButtonComponent,
    IconComponent,
    QuoteToggleComponent,
    ProductCardComponent,
    RevealDirective,
    ProductGalleryComponent,
    KeyFiguresComponent,
    SpecTableComponent,
    CheckListComponent,
    VariantExplorerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.scss',
})
export class ProductPageComponent {
  /** Bound from the route; existence of a product sheet is guaranteed by the guard. */
  readonly domainSlug = input.required<string>();
  readonly productSlug = input.required<string>();

  private readonly catalog = inject(CatalogStore);
  private readonly basket = inject(QuoteBasketService);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly company = inject(COMPANY_INFO);

  protected readonly entry = computed(() => this.catalog.productSheet(this.domainSlug(), this.productSlug()));
  protected readonly details = computed(() => this.entry()?.product.details);

  /** The name in the other language, as a bilingual technical cross-reference. */
  protected readonly altName = computed(() => {
    const name = this.entry()?.product.name;
    if (!name) return '';
    // English trade name as a cross-reference for French readers only.
    return this.i18n.lang() === 'fr' && name.en !== name.fr ? name.en : '';
  });

  /** Other products of the same domain, product sheets first. */
  protected readonly related = computed(() => {
    const entry = this.entry();
    if (!entry) return [];
    return this.catalog
      .entries()
      .filter((e) => e.domain.slug === entry.domain.slug && e.id !== entry.id)
      .sort((a, b) => Number(!!b.product.details) - Number(!!a.product.details))
      .slice(0, 4);
  });

  protected readonly crumbs = computed<readonly Crumb[]>(() => {
    const entry = this.entry();
    if (!entry) return [];
    return [
      { label: this.t().nav.home, link: '/' },
      { label: this.i18n.localize(entry.division.shortTitle), link: ['/divisions', entry.division.id] },
      { label: this.i18n.localize(entry.domain.name), link: ['/solutions', entry.domain.slug] },
      { label: this.i18n.localize(entry.product.name) },
    ];
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const entry = this.entry();
      if (entry?.product.details) {
        seo.update(this.i18n.localize(entry.product.name), this.i18n.localize(entry.product.details.tagline));
      }
    });
  }

  /** Puts the product in the quote basket and goes straight to the request form. */
  protected requestQuote(): void {
    const entry = this.entry();
    if (!entry) return;
    this.basket.add(entry.id);
    void this.router.navigateByUrl('/quote');
  }

  protected positionOf(productSlug: string): number {
    return this.entry()?.domain.products.findIndex((p) => p.slug === productSlug) ?? 0;
  }
}
