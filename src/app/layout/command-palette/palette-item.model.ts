import { Accent, CatalogEntry, Domain } from '@core/models/catalog.model';
import { IconName } from '@core/models/icon-name.model';
import { LocalizedText } from '@core/models/i18n.model';

export interface PaletteItem {
  readonly key: string;
  readonly kind: 'domain' | 'product';
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly icon: IconName;
  readonly accent: Accent;
  readonly route: readonly string[];
  readonly fragment?: string;
}

export const domainToPaletteItem = (domain: Domain, accent: Accent): PaletteItem => ({
  key: `d:${domain.slug}`,
  kind: 'domain',
  title: domain.name,
  subtitle: { fr: `${domain.code} · ${domain.summary.fr}`, en: `${domain.code} · ${domain.summary.en}` },
  icon: domain.icon,
  accent,
  route: ['/solutions', domain.slug],
});

export const entryToPaletteItem = (entry: CatalogEntry): PaletteItem => ({
  key: `p:${entry.id}`,
  kind: 'product',
  title: entry.product.name,
  subtitle: entry.domain.name,
  icon: entry.domain.icon,
  accent: entry.division.accent,
  // Products with a full sheet open it; others jump to their card on the domain page.
  ...(entry.product.details
    ? { route: ['/solutions', entry.domain.slug, entry.product.slug] }
    : { route: ['/solutions', entry.domain.slug], fragment: entry.product.slug }),
});
