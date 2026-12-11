import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { CatalogEntry } from '@core/models/catalog.model';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

/** One slide: product story on the left, product photo on the right. Purely presentational. */
@Component({
  selector: 'tx-product-slide',
  standalone: true,
  imports: [RouterLink, LocalizePipe, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-accent]': 'entry().division.accent' },
  template: `
    @if (details(); as details) {
      <div class="slide__copy">
        <p class="slide__domain mono">
          <tx-icon [name]="entry().domain.icon" [size]="16" />
          {{ entry().domain.name | localize }}
        </p>
        <h3 class="slide__title">
          <a [routerLink]="sheetLink()" [tabindex]="active() ? 0 : -1">{{ entry().product.name | localize }}</a>
        </h3>
        <p class="slide__tagline">{{ details.tagline | localize }}</p>

        <dl class="slide__figures">
          @for (figure of figures(); track figure.label) {
            <div class="figure">
              <dt class="figure__label">{{ figure.label | localize }}</dt>
              <dd class="figure__value">{{ figure.value | localize }}</dd>
            </div>
          }
        </dl>

        <div class="slide__actions">
          <a txButton size="lg" [routerLink]="sheetLink()" [tabindex]="active() ? 0 : -1">
            {{ t().product.viewSheet }} <tx-icon name="arrow-right" [size]="18" />
          </a>
          <button txButton variant="outline" size="lg" type="button" [tabindex]="active() ? 0 : -1" (click)="quoteRequested.emit()">
            {{ t().product.requestQuote }}
          </button>
        </div>
      </div>

      <div class="slide__visual">
        <span class="slide__badge mono">{{ t().featured.badge }}</span>
        @if (cover(); as cover) {
          <img
            class="slide__image"
            [src]="cover.src"
            [alt]="cover.alt | localize"
            [width]="cover.width"
            [height]="cover.height"
            [attr.loading]="eager() ? 'eager' : 'lazy'"
            decoding="async"
          />
        }
      </div>
    }
  `,
  styleUrl: './product-slide.component.scss',
})
export class ProductSlideComponent {
  readonly entry = input.required<CatalogEntry>();
  /** Whether this slide is the visible one (controls focusability of its links). */
  readonly active = input(false);
  /** Load the image eagerly (first slide only). */
  readonly eager = input(false);
  readonly quoteRequested = output<void>();

  protected readonly t = inject(I18nService).t;

  protected readonly details = computed(() => this.entry().product.details);
  protected readonly cover = computed(() => this.details()?.images[0]);
  protected readonly figures = computed(() => this.details()?.keyFigures.slice(0, 3) ?? []);
  protected readonly sheetLink = computed(() => ['/solutions', this.entry().domain.slug, this.entry().product.slug]);
}
