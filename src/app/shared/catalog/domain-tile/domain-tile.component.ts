import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { Accent, Domain } from '@core/models/catalog.model';
import { IconComponent } from '@shared/ui/icon/icon.component';

@Component({
  selector: 'tx-domain-tile',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-accent]': 'accent()' },
  template: `
    <a class="tile" [routerLink]="['/solutions', domain().slug]">
      <div class="tile__top">
        <span class="tile__icon"><tx-icon [name]="domain().icon" [size]="26" [stroke]="1.3" /></span>
        <span class="tile__code mono">{{ domain().code }}</span>
      </div>
      <div class="tile__body">
        <h3 class="tile__title">{{ domain().name | localize }}</h3>
        <p class="tile__summary">{{ domain().summary | localize }}</p>
      </div>
      <div class="tile__bottom mono">
        <span>{{ domain().products.length }} {{ t().domains.families }}</span>
        <span class="tile__arrow"><tx-icon name="arrow-up-right" [size]="18" /></span>
      </div>
    </a>
  `,
  styleUrl: './domain-tile.component.scss',
})
export class DomainTileComponent {
  readonly domain = input.required<Domain>();
  readonly accent = input<Accent>('tech');

  protected readonly t = inject(I18nService).t;
}
