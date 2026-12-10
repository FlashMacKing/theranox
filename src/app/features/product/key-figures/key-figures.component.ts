import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { KeyFigure } from '@core/models/catalog.model';

@Component({
  selector: 'tx-key-figures',
  standalone: true,
  imports: [LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dl class="figures">
      @for (figure of figures(); track $index) {
        <div class="figure">
          <dt class="figure__label">{{ figure.label | localize }}</dt>
          <dd class="figure__value">{{ figure.value | localize }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    .figures { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; margin: 0;
      border: 1px solid var(--line); border-radius: var(--radius-md); background: var(--line); overflow: hidden; }
    .figure { display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 4px;
      padding: var(--space-4); background: var(--ink-950); }
    .figure__value { margin: 0; font-family: var(--font-display); font-size: var(--fs-xl); font-weight: 600;
      color: var(--accent); letter-spacing: -.01em; }
    .figure__label { font-size: var(--fs-xs); color: var(--text-lo); }
  `,
})
export class KeyFiguresComponent {
  readonly figures = input.required<readonly KeyFigure[]>();
}
