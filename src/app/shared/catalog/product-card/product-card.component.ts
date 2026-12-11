import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { CatalogEntry } from '@core/models/catalog.model';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { QuoteToggleComponent } from '../quote-toggle/quote-toggle.component';

@Component({
  selector: 'tx-product-card',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent, QuoteToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-accent]': 'entry().division.accent' },
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  readonly entry = input.required<CatalogEntry>();
  readonly index = input(0);
  readonly showDomain = input(false);
  readonly highlighted = input(false);

  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;

  /** Route to the full product sheet, when this family has one. */
  protected readonly sheetLink = computed(() => {
    const { domain, product } = this.entry();
    return product.details ? ['/solutions', domain.slug, product.slug] : null;
  });

  protected readonly reference = computed(
    () => `${this.entry().domain.code}·${String(this.index() + 1).padStart(2, '0')}`,
  );

  /**
   * The English trade name under the French one, as a technical cross-reference.
   * Not shown in English: a French line there reads as a missing translation.
   */
  protected readonly altName = computed(() => {
    const { name } = this.entry().product;
    return this.i18n.lang() === 'fr' && name.en !== name.fr ? name.en : '';
  });
}
