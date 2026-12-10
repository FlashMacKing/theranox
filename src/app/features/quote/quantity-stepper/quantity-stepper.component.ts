import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-quantity-stepper',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stepper" role="group" [attr.aria-label]="label()">
      <button type="button" [disabled]="value() <= min()" (click)="valueChange.emit(value() - 1)" aria-label="−">
        <tx-icon name="minus" [size]="14" [stroke]="2" />
      </button>
      <output class="mono" aria-live="polite">{{ value() }}</output>
      <button type="button" [disabled]="value() >= max()" (click)="valueChange.emit(value() + 1)" aria-label="+">
        <tx-icon name="plus" [size]="14" [stroke]="2" />
      </button>
    </div>
  `,
  styles: `
    .stepper { display: inline-flex; align-items: center; border: 1px solid var(--line-strong); border-radius: var(--radius-pill); }
    button { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; color: var(--text); }
    button:hover:not([disabled]) { color: var(--text-hi); background: var(--hover); }
    button[disabled] { opacity: .35; cursor: not-allowed; }
    output { min-width: 26px; text-align: center; font-size: var(--fs-sm); color: var(--text-hi); }
  `,
})
export class QuantityStepperComponent {
  readonly value = input.required<number>();
  readonly label = input('Quantity');
  readonly min = input(1);
  readonly max = input(99);
  readonly valueChange = output<number>();
}
