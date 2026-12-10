import { Pipe, PipeTransform, inject } from '@angular/core';
import { LocalizedText } from '@core/models/i18n.model';
import { I18nService } from './i18n.service';

/**
 * Resolves a `LocalizedText` in the active language; plain strings are returned as-is.
 * Impure so it follows language switches; the lookup itself is O(1).
 */
@Pipe({ name: 'localize', standalone: true, pure: false })
export class LocalizePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  /** Plain strings (model references, units) pass through unchanged. */
  transform(text: LocalizedText | string | null | undefined): string {
    if (!text) return '';
    return typeof text === 'string' ? text : this.i18n.localize(text);
  }
}
