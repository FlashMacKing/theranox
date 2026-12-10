import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { Accent, Domain } from '@core/models/catalog.model';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

const VISIBLE_PRODUCTS = 6;

/** Presentational "spec sheet" preview of a single domain. */
@Component({
  selector: 'tx-domain-preview',
  standalone: true,
  imports: [RouterLink, LocalizePipe, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-accent]': 'accent()' },
  template: `
    @if (domain(); as d) {
      <article class="sheet">
        <div class="sheet__visual" aria-hidden="true">
          <span class="sheet__icon"><tx-icon [name]="d.icon" [size]="44" [stroke]="1.2" /></span>
        </div>
        <p class="sheet__code mono">{{ d.code }} — {{ d.headline }}</p>
        <h3 class="sheet__title">{{ d.name | localize }}</h3>
        <p class="sheet__text">{{ d.description | localize }}</p>
        <ul class="sheet__products">
          @for (p of visibleProducts(); track p.slug) {
            <li>{{ p.name | localize }}</li>
          }
          @if (remaining() > 0) {
            <li class="sheet__more mono">+{{ remaining() }}</li>
          }
        </ul>
        <a txButton variant="outline" [routerLink]="['/solutions', d.slug]">
          {{ t().domains.view }} <tx-icon name="arrow-right" [size]="16" />
        </a>
      </article>
    }
  `,
  styleUrl: './domain-preview.component.scss',
})
export class DomainPreviewComponent {
  readonly domain = input<Domain>();
  readonly accent = input<Accent>('tech');

  protected readonly t = inject(I18nService).t;
  protected readonly visibleProducts = computed(() => this.domain()?.products.slice(0, VISIBLE_PRODUCTS) ?? []);
  protected readonly remaining = computed(() => (this.domain()?.products.length ?? 0) - VISIBLE_PRODUCTS);
}
