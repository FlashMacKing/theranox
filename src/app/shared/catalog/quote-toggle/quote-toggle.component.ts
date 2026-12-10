import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { QuoteBasketService } from '@core/quote/quote-basket.service';
import { IconComponent } from '@shared/ui/icon/icon.component';

/** Adds/removes a catalog entry from the RFQ basket. */
@Component({
  selector: 'tx-quote-toggle',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="toggle" [class.is-active]="selected()" [attr.aria-pressed]="selected()"
            [attr.aria-label]="selected() ? t().product.remove : t().product.add"
            (click)="basket.toggle(entryId())">
      <span class="toggle__icon"><tx-icon [name]="selected() ? 'check' : 'plus'" [size]="16" [stroke]="2" /></span>
      <span class="toggle__label">{{ selected() ? t().product.added : t().product.add }}</span>
    </button>
  `,
  styles: `
    .toggle {
      display: inline-flex; align-items: center; gap: var(--space-2);
      padding: 6px 12px 6px 6px; border-radius: var(--radius-pill);
      border: 1px solid var(--line-strong); color: var(--text-hi);
      font-size: var(--fs-xs); font-weight: 600;
      transition: all var(--dur) var(--ease-out);
    }
    .toggle:hover { border-color: rgba(var(--accent-rgb), .7); }
    .toggle__icon {
      display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%;
      background: rgba(var(--accent-rgb), .14); color: var(--accent);
      transition: all var(--dur) var(--ease-out);
    }
    .toggle.is-active { border-color: rgba(var(--accent-rgb), .6); background: rgba(var(--accent-rgb), .1); }
    .toggle.is-active .toggle__icon { background: var(--accent); color: var(--on-accent); transform: rotate(360deg); }
  `,
})
export class QuoteToggleComponent {
  readonly entryId = input.required<string>();

  protected readonly basket = inject(QuoteBasketService);
  protected readonly t = inject(I18nService).t;
  protected readonly selected = computed(() => this.basket.has(this.entryId()));
}
