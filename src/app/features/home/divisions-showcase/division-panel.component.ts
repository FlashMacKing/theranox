import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { Accent, Division } from '@core/models/catalog.model';
import { IconName } from '@core/models/icon-name.model';
import { IconComponent } from '@shared/ui/icon/icon.component';

const DIVISION_ICONS: Readonly<Record<Accent, IconName>> = {
  bio: 'dna',
  tech: 'chip',
  clean: 'airflow',
  nuclear: 'radiation',
};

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

  protected readonly t = inject(I18nService).t;

  /** Pictogram that reads at a glance: life science vs. advanced technologies. */
  protected readonly icon = computed<IconName>(() => DIVISION_ICONS[this.division().accent]);
}
