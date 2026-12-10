import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { IconComponent } from '@shared/ui/icon/icon.component';

/** Two-column panel listing every domain, grouped by division. */
@Component({
  selector: 'tx-mega-menu',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.scss',
})
export class MegaMenuComponent {
  readonly navigate = output<void>();

  protected readonly catalog = inject(CatalogStore);
  protected readonly t = inject(I18nService).t;
}
