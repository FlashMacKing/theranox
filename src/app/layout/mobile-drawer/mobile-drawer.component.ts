import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { OverlayStateService } from '@core/ui-state/overlay-state.service';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { LanguageSwitchComponent } from '../language-switch/language-switch.component';

@Component({
  selector: 'tx-mobile-drawer',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent, LanguageSwitchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-open]': 'overlays.drawerOpen()', '[attr.aria-hidden]': '!overlays.drawerOpen()' },
  template: `
    <nav class="drawer" [attr.aria-label]="t().nav.mobile">
      @for (division of catalog.divisions(); track division.id) {
        <section class="group" [attr.data-accent]="division.accent">
          <a class="group__title" [routerLink]="['/divisions', division.id]" (click)="overlays.close()">
            <span class="mono">{{ division.index }}</span> {{ division.shortTitle | localize }}
          </a>
          <ul>
            @for (domain of catalog.domainsOf(division.id); track domain.slug) {
              <li>
                <a class="link" [routerLink]="['/solutions', domain.slug]" (click)="overlays.close()">
                  <tx-icon [name]="domain.icon" [size]="18" /> {{ domain.name | localize }}
                </a>
              </li>
            }
          </ul>
        </section>
      }
      <div class="primary">
        <a routerLink="/catalog" (click)="overlays.close()">{{ t().nav.catalog }}</a>
        <a routerLink="/about" (click)="overlays.close()">{{ t().nav.about }}</a>
        <a routerLink="/quote" (click)="overlays.close()">{{ t().nav.quote }}</a>
      </div>
      <tx-language-switch />
    </nav>
  `,
  styles: `
    :host { position: fixed; inset: var(--header-h) 0 0; z-index: 45; overflow-y: auto;
      background: var(--ink-950);
      opacity: 0; visibility: hidden; transform: translateY(-12px);
      transition: opacity var(--dur) var(--ease-out), transform var(--dur) var(--ease-out), visibility var(--dur); }
    :host(.is-open) { opacity: 1; visibility: visible; transform: none; }
    .drawer { display: grid; gap: var(--space-6); padding: var(--space-6) 1.25rem var(--space-8); }
    .group { display: grid; gap: var(--space-3); }
    .group__title { font-family: var(--font-display); font-size: var(--fs-xl); color: var(--text-hi); }
    .group__title .mono { color: var(--accent); font-size: var(--fs-sm); margin-right: var(--space-2); }
    .link { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) 0; color: var(--text); }
    .link tx-icon { color: var(--accent); }
    .primary { display: grid; gap: var(--space-3); padding-top: var(--space-5); border-top: 1px solid var(--line);
      font-family: var(--font-display); font-size: var(--fs-2xl); color: var(--text-hi); }
  `,
})
export class MobileDrawerComponent {
  protected readonly catalog = inject(CatalogStore);
  protected readonly overlays = inject(OverlayStateService);
  protected readonly t = inject(I18nService).t;
}
