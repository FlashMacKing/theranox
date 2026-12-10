import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { QuoteBasketService } from '@core/quote/quote-basket.service';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-quote-indicator',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="indicator" routerLink="/quote" routerLinkActive="is-active"
       [attr.aria-label]="t().nav.quoteBasket + ' (' + basket.count() + ')'">
      <tx-icon name="clipboard" [size]="18" />
      <span class="indicator__label">{{ t().nav.quote }}</span>
      @if (basket.count()) {
        <span class="indicator__badge mono">{{ basket.count() }}</span>
      }
    </a>
  `,
  styles: `
    .indicator { position: relative; display: inline-flex; align-items: center; gap: var(--space-2); height: 38px; padding-inline: 14px;
      border-radius: var(--radius-pill); color: var(--on-accent); font-size: var(--fs-sm); font-weight: 600; white-space: nowrap;
      background: var(--cyan); transition: background-color var(--dur); }
    .indicator:hover, .indicator.is-active { background: color-mix(in srgb, var(--cyan) 85%, #000); }
    .indicator__badge { display: grid; place-items: center; min-width: 22px; height: 22px; padding-inline: 6px; border-radius: var(--radius-pill);
      background: var(--ink-950); color: var(--text-hi); font-size: .72rem; animation: pop var(--dur) var(--ease-out); }
    @keyframes pop { from { transform: scale(.4); } }
    @media (max-width: 1180px) { .indicator__label { display: none; } }
  `,
})
export class QuoteIndicatorComponent {
  protected readonly basket = inject(QuoteBasketService);
  protected readonly t = inject(I18nService).t;
}
