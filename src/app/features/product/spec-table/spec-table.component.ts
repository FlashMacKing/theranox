import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { SpecTable } from '@core/models/catalog.model';

/**
 * Specification table. Multi-model tables scroll horizontally with a sticky first column;
 * single-value tables (no models) render as a two-column parameter/value list.
 */
@Component({
  selector: 'tx-spec-table',
  standalone: true,
  imports: [LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="scroller" tabindex="0" [attr.aria-label]="caption()">
      <table>
        <caption class="visually-hidden">{{ caption() }}</caption>
        <thead>
          <tr>
            <th scope="col">{{ parameterLabel() }}</th>
            @for (model of columns(); track $index) { <th scope="col" class="mono">{{ model | localize }}</th> }
          </tr>
        </thead>
        <tbody>
          @for (row of table().rows; track $index) {
            <tr>
              <th scope="row">{{ row.label | localize }}</th>
              @for (value of row.values; track $index) { <td>{{ value | localize }}</td> }
            </tr>
          }
        </tbody>
      </table>
    </div>
    @if (table().note; as note) { <p class="note">{{ note | localize }}</p> }
  `,
  styles: `
    :host { display: grid; gap: var(--space-3); }
    .scroller { overflow-x: auto; border: 1px solid var(--line); border-radius: var(--radius-md); background: var(--ink-950); }
    .scroller:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    table { width: 100%; border-collapse: collapse; font-size: var(--fs-sm); }
    th, td { padding: 12px 16px; text-align: left; white-space: nowrap; border-bottom: 1px solid var(--line); }
    tbody tr:last-child th, tbody tr:last-child td { border-bottom: 0; }
    thead th { position: sticky; top: 0; background: var(--ink-900); font-size: var(--fs-xs); font-weight: 600;
      letter-spacing: .04em; color: var(--text-hi); }
    thead th.mono { color: var(--accent); }
    tbody th { position: sticky; left: 0; z-index: 1; background: var(--ink-950); font-weight: 500; color: var(--text); }
    td { color: var(--text-hi); white-space: normal; min-width: 8rem; }
    tbody tr:hover th, tbody tr:hover td { background: var(--ink-900); }
    .note { font-size: var(--fs-xs); color: var(--text-lo); }
  `,
})
export class SpecTableComponent {
  readonly table = input.required<SpecTable>();
  readonly caption = input('');
  readonly parameterLabel = input('Parameter');
  readonly valueLabel = input('Value');

  /** Model references, or a single "Value" column for single-configuration products. */
  protected readonly columns = computed(() =>
    this.table().models.length ? this.table().models : [this.valueLabel()],
  );
}
