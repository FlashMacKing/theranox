import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { SUPPORTED_LANGS } from '@core/models/i18n.model';

@Component({
  selector: 'tx-language-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="switch mono" role="group" [attr.aria-label]="i18n.t().nav.language">
      <span class="thumb" [class.is-right]="i18n.lang() === 'en'" aria-hidden="true"></span>
      @for (lang of langs; track lang) {
        <button type="button" [class.is-active]="i18n.lang() === lang"
                [attr.aria-pressed]="i18n.lang() === lang" (click)="i18n.use(lang)">
          {{ lang }}
        </button>
      }
    </div>
  `,
  styles: `
    .switch { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 3px;
      border: 1px solid var(--line-strong); border-radius: var(--radius-pill); font-size: var(--fs-xs); }
    button { position: relative; z-index: 1; width: 36px; height: 28px; text-transform: uppercase; letter-spacing: .08em;
      color: var(--text-lo); transition: color var(--dur); }
    button.is-active { color: var(--on-accent); font-weight: 500; }
    .thumb { position: absolute; top: 3px; left: 3px; width: 36px; height: 28px; border-radius: var(--radius-pill);
      background: var(--cyan); transition: transform var(--dur) var(--ease-out); }
    .thumb.is-right { transform: translateX(36px); }
  `,
})
export class LanguageSwitchComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly langs = SUPPORTED_LANGS;
}
