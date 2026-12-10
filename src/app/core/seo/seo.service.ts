import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const BRAND = 'THERANOX';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  /** Sets the document title (suffixed with the brand) and meta description. */
  update(pageTitle: string, description?: string): void {
    const full = pageTitle.startsWith(BRAND) ? pageTitle : `${pageTitle} · ${BRAND}`;
    this.title.setTitle(full);
    this.meta.updateTag({ property: 'og:title', content: full });
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
  }
}
