import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { QuoteReceipt } from '@core/models/quote.model';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-quote-success',
  standalone: true,
  imports: [ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="success" role="status">
      <span class="success__badge"><tx-icon name="check" [size]="34" [stroke]="2" /></span>
      <h2 class="success__title">{{ t().quote.success.title }}</h2>
      <p>{{ t().quote.success.text }}</p>
      <p class="success__ref mono">{{ t().quote.success.reference }} · <strong>{{ receipt().reference }}</strong></p>
      <button txButton variant="outline" type="button" (click)="restart.emit()">{{ t().quote.success.newRequest }}</button>
    </div>
  `,
  styles: `
    .success { display: grid; justify-items: center; gap: var(--space-4); padding: var(--space-8) var(--space-5); text-align: center;
      border: 1px solid var(--line); border-radius: var(--radius-lg); background: var(--ink-900); }
    .success__badge { display: grid; place-items: center; width: 84px; height: 84px; border-radius: 50%;
      background: var(--bio); color: var(--on-accent);
      animation: pop 600ms var(--ease-out); }
    .success__title { font-size: var(--fs-2xl); }
    .success__ref { padding: 8px 16px; border: 1px dashed var(--line-strong); border-radius: var(--radius-pill); font-size: var(--fs-sm); }
    .success__ref strong { color: var(--bio); font-weight: 500; }
    @keyframes pop { from { transform: scale(.3); opacity: 0; } }
  `,
})
export class QuoteSuccessComponent {
  readonly receipt = input.required<QuoteReceipt>();
  readonly restart = output<void>();

  protected readonly t = inject(I18nService).t;
}
