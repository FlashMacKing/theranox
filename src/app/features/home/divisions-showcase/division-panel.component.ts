import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { Division } from '@core/models/catalog.model';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-division-panel',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-accent]': 'division().accent' },
  templateUrl: './division-panel.component.html',
  styleUrl: './division-panel.component.scss',
})
export class DivisionPanelComponent {
  readonly division = input.required<Division>();

  private readonly catalog = inject(CatalogStore);
  protected readonly t = inject(I18nService).t;

  protected readonly domains = computed(() => this.catalog.domainsOf(this.division().id));
  protected readonly familyCount = computed(() => this.catalog.familyCountOf(this.division().id));
}
