import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '@core/models/icon-name.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'tx-empty-state',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="empty">
      <span class="empty__icon"><tx-icon [name]="icon()" [size]="28" /></span>
      <p>{{ message() }}</p>
      <ng-content />
    </div>
  `,
  styles: `
    .empty { display: grid; justify-items: center; gap: var(--space-4); padding: var(--space-8) var(--space-5);
      border: 1px dashed var(--line-strong); border-radius: var(--radius-lg); text-align: center; color: var(--text); }
    .empty__icon { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%;
      background: rgba(var(--accent-rgb), .1); color: var(--accent); }
  `,
})
export class EmptyStateComponent {
  readonly message = input.required<string>();
  readonly icon = input<IconName>('search');
}
