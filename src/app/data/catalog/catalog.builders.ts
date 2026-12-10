import { LocalizedText } from '@core/models/i18n.model';
import { ProductDetails, ProductFamily } from '@core/models/catalog.model';
import { slugify } from '@core/utils/slugify';

/** Small builders that keep the catalog data files declarative and readable. */
export const text = (fr: string, en: string): LocalizedText => ({ fr, en });

export const product = (
  en: string,
  fr: string,
  category?: LocalizedText,
  details?: ProductDetails,
): ProductFamily => ({
  slug: slugify(en),
  name: { fr, en },
  ...(category ? { category } : {}),
  ...(details ? { details } : {}),
});

/** Same text in both languages — model references, units, standards. */
export const same = (value: string): LocalizedText => ({ fr: value, en: value });
