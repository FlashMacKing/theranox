import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { OverlayStateService } from '@core/ui-state/overlay-state.service';
import { IconComponent } from '@shared/ui/icon/icon.component';

/** Opens the command palette; advertises the ⌘K / Ctrl K shortcut. */
@Component({
  selector: 'tx-search-trigger',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="trigger" (click)="overlays.open('palette')" [attr.aria-label]="t().nav.searchCatalog">
      <tx-icon name="search" [size]="17" />
      <span class="trigger__label">{{ t().nav.search }}</span>
      <kbd class="trigger__kbd mono">{{ shortcut }}</kbd>
    </button>
  `,
  styles: `
    .trigger { display: inline-flex; align-items: center; gap: var(--space-2); height: 38px; padding: 0 6px 0 12px;
      border: 1px solid var(--line-strong); border-radius: var(--radius-pill); color: var(--text-lo); font-size: var(--fs-sm);
      transition: border-color var(--dur), color var(--dur); }
    .trigger:hover { border-color: rgba(var(--accent-rgb), .6); color: var(--text-hi); }
    .trigger__label { padding-right: var(--space-4); }
    .trigger__kbd { padding: 3px 8px; border-radius: var(--radius-pill); background: var(--hover); font-size: .7rem; color: var(--text); }
    @media (max-width: 1100px) { .trigger__label, .trigger__kbd { display: none; } .trigger { width: 38px; justify-content: center; padding: 0; } }
  `,
})
export class SearchTriggerComponent {
  protected readonly overlays = inject(OverlayStateService);
  protected readonly t = inject(I18nService).t;
  protected readonly shortcut =
    typeof navigator !== 'undefined' && /Mac|iP(hone|ad)/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
}
