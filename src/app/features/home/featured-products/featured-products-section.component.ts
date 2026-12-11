import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { CatalogEntry } from '@core/models/catalog.model';
import { QuoteBasketService } from '@core/quote/quote-basket.service';
import { FEATURED_PRODUCTS } from '@data/catalog/featured-products.config';
import { ProductSliderComponent } from './product-slider/product-slider.component';

/** Home-page showcase of the flagship products, as an auto-playing slider. */
@Component({
  selector: 'tx-featured-products-section',
  standalone: true,
  imports: [ProductSliderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (slides().length) {
      <section class="featured" aria-labelledby="featured-title">
        <div class="container featured__inner">
          <header class="featured__head">
            <p class="featured__eyebrow mono">{{ t().featured.eyebrow }}</p>
            <h2 id="featured-title" class="featured__title">{{ t().featured.title }}</h2>
            <p class="featured__lead">{{ t().featured.lead }}</p>
          </header>
          <tx-product-slider [slides]="slides()" (quoteRequested)="requestQuote($event)" />
        </div>
      </section>
    }
  `,
  styles: `
    .featured { padding-block: var(--space-8); background: linear-gradient(180deg, var(--ink-950) 0%, var(--ink-900) 100%); }
    .featured__inner { display: grid; gap: var(--space-7); }
    .featured__head { display: grid; gap: var(--space-3); max-width: 720px; }
    .featured__eyebrow {
      display: inline-flex; align-items: center; gap: var(--space-3);
      font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: 0.16em; color: var(--cyan);
    }
    .featured__eyebrow::before { content: ''; width: 28px; height: 1px; background: currentColor; }
    .featured__title { font-size: var(--fs-2xl); }
    .featured__lead { color: var(--text); }
  `,
})
export class FeaturedProductsSectionComponent {
  private readonly catalog = inject(CatalogStore);
  private readonly basket = inject(QuoteBasketService);
  private readonly router = inject(Router);
  private readonly featured = inject(FEATURED_PRODUCTS);
  protected readonly t = inject(I18nService).t;

  /** Featured references resolved against the live catalog; unknown or sheet-less products are skipped. */
  protected readonly slides = computed<readonly CatalogEntry[]>(() =>
    this.featured
      .map((ref) => this.catalog.productSheet(ref.domainSlug, ref.productSlug))
      .filter((entry): entry is CatalogEntry => entry !== undefined),
  );

  protected requestQuote(entry: CatalogEntry): void {
    this.basket.add(entry.id);
    void this.router.navigate(['/quote']);
  }
}
