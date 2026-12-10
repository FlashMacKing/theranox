import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { LocalizedText } from '@core/models/i18n.model';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-check-list',
  standalone: true,
  imports: [LocalizePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="list" [class.list--two]="columns() === 2">
      @for (item of items(); track $index) {
        <li>
          <span class="tick" aria-hidden="true"><tx-icon name="check" [size]="14" [stroke]="2.4" /></span>
          {{ item | localize }}
        </li>
      }
    </ul>
  `,
  styles: `
    .list { display: grid; gap: var(--space-3); }
    .list--two { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--space-6); }
    @media (max-width: 720px) { .list--two { grid-template-columns: 1fr; } }
    li { display: grid; grid-template-columns: 24px 1fr; gap: var(--space-3); align-items: start; color: var(--text-hi); }
    .tick { display: grid; place-items: center; width: 22px; height: 22px; margin-top: 1px; border-radius: 50%;
      background: rgba(var(--accent-rgb), .12); color: var(--accent); }
  `,
})
export class CheckListComponent {
  readonly items = input.required<readonly LocalizedText[]>();
  readonly columns = input<1 | 2>(1);
}
