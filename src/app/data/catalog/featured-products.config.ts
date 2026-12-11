import { InjectionToken } from '@angular/core';

/** Reference to a catalog product, by its domain and product slugs. */
export interface FeaturedProductRef {
  readonly domainSlug: string;
  readonly productSlug: string;
}

/**
 * Products promoted in the home-page slider, in display order.
 * Only products with a full product sheet are shown; edit this list to change the selection.
 */
export const FEATURED_PRODUCTS = new InjectionToken<readonly FeaturedProductRef[]>('FEATURED_PRODUCTS', {
  providedIn: 'root',
  factory: () => [
    { domainSlug: 'microelectronics-nanotechnology', productSlug: 'thermal-stream-temperature-conditioners' },
    { domainSlug: 'environmental-thermal-testing', productSlug: 'climatic-chambers' },
  ],
});
