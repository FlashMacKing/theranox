import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { LocalizedText } from '@core/models/i18n.model';

@Component({
  selector: 'tx-applications-list',
  standalone: true,
  imports: [LocalizePipe, DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="box">
      <p class="box__title mono">{{ title() }}</p>
      <ol class="box__list">
        @for (item of items(); track $index) {
          <li><span class="box__num mono">{{ $index + 1 | number: '2.0' }}</span>{{ item | localize }}</li>
        }
      </ol>
    </div>
  `,
  styles: `
    .box { padding: var(--space-5); border: 1px solid var(--line); border-radius: var(--radius-md); background: var(--ink-900); }
    .box__title { margin-bottom: var(--space-4); font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: .14em; color: var(--accent); }
    .box__list { display: grid; gap: var(--space-3); }
    li { display: grid; grid-template-columns: 28px 1fr; font-size: var(--fs-sm); color: var(--text-hi); }
    .box__num { font-size: var(--fs-xs); color: var(--text-lo); padding-top: 2px; }
  `,
})
export class ApplicationsListComponent {
  readonly title = input.required<string>();
  readonly items = input.required<readonly LocalizedText[]>();
}
