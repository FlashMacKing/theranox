import { Lang } from '@core/models/i18n.model';
import { Dictionary, EN } from './en';
import { FR } from './fr';

export type { Dictionary } from './en';

export const DICTIONARIES: Readonly<Record<Lang, Dictionary>> = { fr: FR, en: EN };
