import { DomainIconName } from './icon-name.model';
import { LocalizedText } from './i18n.model';

export type DivisionId = 'life-science' | 'advanced-technologies' | 'cleanroom' | 'nuclear';

/** Visual identity of a division, mapped to design tokens. */
export type Accent = 'bio' | 'tech' | 'clean' | 'nuclear';

export interface Division {
  readonly id: DivisionId;
  readonly index: string;
  readonly accent: Accent;
  readonly title: LocalizedText;
  readonly shortTitle: LocalizedText;
  readonly tagline: LocalizedText;
  readonly description: LocalizedText;
  readonly audiences: readonly LocalizedText[];
  /** Hidden divisions (and their domains and products) are left out of the whole site. */
  readonly hidden?: boolean;
}

export interface ProductImage {
  /** Path relative to the app root, e.g. `assets/products/uv-chamber-1.webp`. */
  readonly src: string;
  readonly alt: LocalizedText;
  readonly width: number;
  readonly height: number;
}

/** A headline figure shown on the product sheet (e.g. "-70 → +180 °C"). */
export interface KeyFigure {
  readonly value: string | LocalizedText;
  readonly label: LocalizedText;
}

/** One row of a specification table; `values` align with `SpecTable.models`. */
export interface SpecRow {
  readonly label: LocalizedText;
  readonly values: readonly (string | LocalizedText)[];
}

export interface SpecTable {
  /** Column headers — model references, or a single "Value" column. */
  readonly models: readonly (string | LocalizedText)[];
  readonly rows: readonly SpecRow[];
  readonly note?: LocalizedText;
}

/** A model or version within a product family (e.g. "Air Shower Tunnel Type"). */
export interface ProductVariant {
  readonly slug: string;
  readonly name: LocalizedText;
  readonly summary: LocalizedText;
  readonly image?: ProductImage;
  /** Short list of distinguishing points. */
  readonly features?: readonly LocalizedText[];
  readonly specs?: SpecTable;
}

/** Rich product sheet. Families without one are shown as simple catalog cards. */
export interface ProductDetails {
  readonly tagline: LocalizedText;
  readonly overview: readonly LocalizedText[];
  readonly images: readonly ProductImage[];
  readonly keyFigures: readonly KeyFigure[];
  readonly highlights: readonly LocalizedText[];
  readonly applications: readonly LocalizedText[];
  readonly industries: readonly LocalizedText[];
  readonly specs?: SpecTable;
  readonly options?: readonly LocalizedText[];
  /** Models and versions available in this family. */
  readonly variants?: readonly ProductVariant[];
}

export interface ProductFamily {
  readonly slug: string;
  readonly name: LocalizedText;
  /** Optional technical family (e.g. "Thin Film Deposition"). */
  readonly category?: LocalizedText;
  readonly details?: ProductDetails;
}

export interface Domain {
  readonly slug: string;
  readonly divisionId: DivisionId;
  readonly code: string;
  readonly icon: DomainIconName;
  readonly name: LocalizedText;
  /** English headline, kept as the technical reference title. */
  readonly headline: string;
  readonly summary: LocalizedText;
  readonly description: LocalizedText;
  readonly applications: readonly LocalizedText[];
  readonly products: readonly ProductFamily[];
}

/** Flattened, denormalised read model used by search, quote basket and listings. */
export interface CatalogEntry {
  readonly id: string;
  readonly product: ProductFamily;
  readonly domain: Domain;
  readonly division: Division;
}

export const catalogEntryId = (domainSlug: string, productSlug: string): string =>
  `${domainSlug}:${productSlug}`;
