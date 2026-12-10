import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { SeoService } from '@core/seo/seo.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-not-found-page',
  standalone: true,
  imports: [RouterLink, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="lost">
      <div class="lost__inner container">
        <p class="lost__code mono">{{ t().notFound.code }}</p>
        <h1 class="lost__title">{{ t().notFound.title }}</h1>
        <p>{{ t().notFound.text }}</p>
        <a txButton routerLink="/">{{ t().notFound.back }} <tx-icon name="arrow-right" [size]="18" /></a>
      </div>
    </section>
  `,
  styles: `
    .lost { position: relative; display: grid; place-items: center; min-height: 90vh; padding-top: var(--header-h); overflow: hidden; text-align: center; }
    .lost__inner { position: relative; display: grid; justify-items: center; gap: var(--space-5); }
    .lost__code { font-size: var(--fs-sm); letter-spacing: .2em; text-transform: uppercase; color: var(--signal); }
    .lost__title { font-size: var(--fs-3xl); max-width: 18ch; }
  `,
})
export class NotFoundPageComponent {
  protected readonly t = inject(I18nService).t;

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.update(this.t().seo.notFound));
  }
}
