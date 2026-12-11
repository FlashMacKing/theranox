import { LocalizedText } from '@core/models/i18n.model';
import { ProductImage, ProductVariant, SpecRow, SpecTable } from '@core/models/catalog.model';
import { slugify } from '@core/utils/slugify';
import { text } from '../catalog.builders';
import { PHOTO_SIZES } from './photo-sizes';

/** Builders shared by the clean-room product sheets. */

export const photo = (file: string, fr: string, en: string): ProductImage => {
  const [width, height] = PHOTO_SIZES[file] ?? [900, 900];
  return { src: `assets/products/cleanroom/${file}.webp`, width, height, alt: text(fr, en) };
};

type Cell = string | LocalizedText;

/** Decimal points become commas in French ("0.35" → "0,35"); words must be passed as LocalizedText. */
const localizeNumber = (value: Cell): Cell =>
  typeof value === 'string' && /\d\.\d/.test(value) ? { en: value, fr: value.replace(/(\d)\.(\d)/g, '$1,$2') } : value;

export const row = (fr: string, en: string, ...values: Cell[]): SpecRow => ({
  label: text(fr, en),
  values: values.map(localizeNumber),
});

export const specs = (models: readonly (string | LocalizedText)[], rows: readonly SpecRow[], note?: LocalizedText): SpecTable => ({
  models,
  rows,
  ...(note ? { note } : {}),
});

export const variant = (
  en: string,
  fr: string,
  summary: LocalizedText,
  extras: Omit<ProductVariant, 'slug' | 'name' | 'summary'> = {},
): ProductVariant => ({ slug: slugify(en), name: text(fr, en), summary, ...extras });

// ── Recurring specification values ──
export const STEEL_BODY = text('Acier peint époxy 1,6 mm ou inox 1,5 mm', '1.6 mm powder-coated steel or 1.5 mm stainless steel');
export const STEEL_BODY_PASS_BOX = text('Acier peint époxy 1,6 mm ou inox 1,2 mm (SUS 304 en option)', '1.6 mm powder-coated steel or 1.2 mm stainless steel (SUS 304 optional)');
export const HEPA_9999 = text('HEPA, cadre aluminium, 99,99 % à 0,3 µm', 'HEPA, aluminium frame, 99.99 % at 0.3 µm');
export const HEPA_H14 = text('HEPA H14, cadre aluminium, 99,995 % à 0,3 µm', 'HEPA H14, aluminium frame, 99.995 % at 0.3 µm');
export const PREFILTER_22 = text('Non-tissé 22 mm, cadre aluminium', '22 mm non-woven media, aluminium frame');
export const SHOWER_VELOCITY = text('Douche > 22 m/s · Brise 10–12 m/s', 'Shower > 22 m/s · Breeze 10–12 m/s');
export const DOOR_45 = text('Cadre aluminium anodisé 45 mm, vitrage trempé 5 mm', '45 mm anodised aluminium frame, 5 mm tempered glass');
export const PASS_BOX_ACCESSORIES = text('Hublot 5 mm, alarme, voyants, interphone', '5 mm viewing window, alarm, indicators, intercom');
export const EC_MOTOR = text('Moteur EC sans balais à variation de vitesse', 'EC brushless variable-speed motor');
export const SINGLE_PHASE = text('Monophasé 110/220 V, 50/60 Hz', 'Single-phase 110/220 V, 50/60 Hz');
export const SINGLE_PHASE_220 = text('Monophasé 220 V, 50/60 Hz', 'Single-phase 220 V, 50/60 Hz');
export const THREE_PHASE = text('Triphasé 220/380 V, 50/60 Hz', 'Three-phase 220/380 V, 50/60 Hz');
export const ON_REQUEST = text('Sur demande', 'On request');
