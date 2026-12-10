import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Lang, LocalizedText, isLang } from '@core/models/i18n.model';
import { StoragePort } from '@core/storage/storage.port';
import { DICTIONARIES, Dictionary } from '@data/i18n';

const STORAGE_KEY = 'lang';
const DEFAULT_LANG: Lang = 'fr';

/** Signal-based, type-safe translation service. */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly storage = inject(StoragePort);
  private readonly document = inject(DOCUMENT);

  private readonly current = signal<Lang>(this.resolveInitialLang());

  readonly lang = this.current.asReadonly();
  /** Active dictionary; read it in templates as `t().section.key` for full type-safety. */
  readonly t = computed<Dictionary>(() => DICTIONARIES[this.current()]);

  constructor() {
    effect(() => {
      const lang = this.current();
      this.document.documentElement.lang = lang;
      this.storage.write(STORAGE_KEY, lang);
    });
  }

  use(lang: Lang): void {
    this.current.set(lang);
  }

  toggle(): void {
    this.current.update((lang) => (lang === 'fr' ? 'en' : 'fr'));
  }

  localize(text: LocalizedText): string {
    return text[this.current()];
  }

  private resolveInitialLang(): Lang {
    const stored = this.storage.read<string>(STORAGE_KEY);
    if (isLang(stored)) return stored;
    const browser = this.document.defaultView?.navigator.language.slice(0, 2);
    return isLang(browser) ? browser : DEFAULT_LANG;
  }
}
