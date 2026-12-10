import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'tx-search-field',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="field">
      <tx-icon name="search" [size]="18" />
      <span class="visually-hidden">{{ placeholder() }}</span>
      <input type="search" [placeholder]="placeholder()" [value]="value()"
             (input)="value.set($any($event.target).value)" autocomplete="off" spellcheck="false" />
      @if (value()) {
        <button type="button" class="clear" (click)="value.set('')" [attr.aria-label]="clearLabel()">
          <tx-icon name="close" [size]="16" />
        </button>
      }
    </label>
  `,
  styles: `
    .field {
      display: flex; align-items: center; gap: var(--space-3);
      height: 52px; padding-inline: var(--space-4);
      border: 1px solid var(--line-strong); border-radius: var(--radius-pill);
      background: var(--ink-950); color: var(--text-lo);
      transition: border-color var(--dur), box-shadow var(--dur);
    }
    .field:focus-within { border-color: var(--accent); box-shadow: 0 0 0 4px rgba(var(--accent-rgb), .12); color: var(--accent); }
    input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; color: var(--text-hi); }
    input::placeholder { color: var(--text-lo); }
    input::-webkit-search-cancel-button { display: none; }
    .clear { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; color: var(--text); }
    .clear:hover { background: var(--hover); }
  `,
})
export class SearchFieldComponent {
  readonly value = model('');
  readonly placeholder = input('');
  readonly clearLabel = input('Clear');
}
