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
    { domainSlug: 'nuclear-shielding', productSlug: 'l-block-shielded-workstation' },
    { domainSlug: 'nuclear-shielding', productSlug: 'radiation-shielding-doors' },
    { domainSlug: 'nuclear-shielding', productSlug: 'mobile-radiation-shields' },
    { domainSlug: 'nuclear-shielding', productSlug: 'shielded-safety-storage' },
    // Last: its current photo carries a supplier watermark.
    { domainSlug: 'nuclear-shielding', productSlug: 'shielded-waste-containers' },
    // Shown again once the Microelectronics & Nuclear division is unhidden:
    { domainSlug: 'microelectronics-nanotechnology', productSlug: 'thermal-stream-temperature-conditioners' },
    { domainSlug: 'environmental-thermal-testing', productSlug: 'climatic-chambers' },
  ],
});
