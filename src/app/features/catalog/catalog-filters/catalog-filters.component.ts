import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { DivisionId } from '@core/models/catalog.model';
import { IconComponent } from '@shared/ui/icon/icon.component';

/** Presentational facet panel: division + domain. Emits, never mutates. */
@Component({
  selector: 'tx-catalog-filters',
  standalone: true,
  imports: [LocalizePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalog-filters.component.html',
  styleUrl: './catalog-filters.component.scss',
})
export class CatalogFiltersComponent {
  readonly divisionId = input<DivisionId | null>(null);
  readonly domainSlug = input<string | null>(null);

  readonly divisionChange = output<DivisionId | null>();
  readonly domainChange = output<string | null>();

  protected readonly catalog = inject(CatalogStore);
  protected readonly t = inject(I18nService).t;

  protected readonly visibleDomains = computed(() => {
    const division = this.divisionId();
    return division ? this.catalog.domainsOf(division) : this.catalog.domains();
  });

  protected accentOf(divisionId: DivisionId): string {
    return this.catalog.division(divisionId)?.accent ?? 'tech';
  }
}
