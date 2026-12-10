export const SUPPORTED_LANGS = ['fr', 'en'] as const;

export type Lang = (typeof SUPPORTED_LANGS)[number];

/** A piece of copy available in every supported language. */
export type LocalizedText = Readonly<Record<Lang, string>>;

export const isLang = (value: unknown): value is Lang =>
  typeof value === 'string' && (SUPPORTED_LANGS as readonly string[]).includes(value);
