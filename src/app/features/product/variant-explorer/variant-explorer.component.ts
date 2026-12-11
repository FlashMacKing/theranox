import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { ProductVariant } from '@core/models/catalog.model';
import { CheckListComponent } from '../check-list/check-list.component';
import { SpecTableComponent } from '../spec-table/spec-table.component';

/**
 * Models & versions of a product family: a list of models on one side,
 * the selected model's photo, description and specifications on the other (WAI-ARIA tabs).
 */
@Component({
  selector: 'tx-variant-explorer',
  standalone: true,
  imports: [LocalizePipe, CheckListComponent, SpecTableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="list" role="tablist" aria-orientation="vertical" [attr.aria-label]="t().product.variants" (keydown)="onKeydown($event)">
      @for (item of variants(); track item.slug; let i = $index) {
        <button
          type="button"
          role="tab"
          class="tab"
          [id]="'variant-tab-' + item.slug"
          [attr.aria-selected]="i === selected()"
          [attr.aria-controls]="'variant-panel'"
          [tabindex]="i === selected() ? 0 : -1"
          (click)="selected.set(i)"
        >
          @if (item.image; as image) {
            <img class="tab__thumb" [src]="image.src" alt="" width="56" height="56" loading="lazy" decoding="async" />
          } @else {
            <span class="tab__thumb tab__thumb--empty" aria-hidden="true">{{ i + 1 }}</span>
          }
          <span class="tab__name">{{ item.name | localize }}</span>
        </button>
      }
    </div>

    @if (current(); as item) {
      <div class="panel" id="variant-panel" role="tabpanel" [attr.aria-labelledby]="'variant-tab-' + item.slug">
        <div class="panel__top">
          @if (item.image; as image) {
            <div class="panel__media">
              <img [src]="image.src" [alt]="image.alt | localize" [width]="image.width" [height]="image.height" decoding="async" />
            </div>
          }
          <div class="panel__copy">
            <p class="panel__count mono">{{ selected() + 1 }} / {{ variants().length }}</p>
            <h3 class="panel__title">{{ item.name | localize }}</h3>
            <p class="panel__summary">{{ item.summary | localize }}</p>
            @if (item.features?.length) {
              <tx-check-list [items]="item.features!" />
            }
          </div>
        </div>
        @if (item.specs; as specs) {
          <tx-spec-table [table]="specs" [caption]="(item.name | localize) + ' — ' + t().product.specs"
                         [parameterLabel]="t().product.parameter" [valueLabel]="t().product.value" />
        }
      </div>
    }
  `,
  styleUrl: './variant-explorer.component.scss',
})
export class VariantExplorerComponent {
  readonly variants = input.required<readonly ProductVariant[]>();

  protected readonly t = inject(I18nService).t;
  protected readonly selected = signal(0);
  protected readonly current = computed(() => this.variants()[this.selected()]);

  constructor() {
    // A new product family starts on its first model.
    effect(
      () => {
        this.variants();
        this.selected.set(0);
      },
      { allowSignalWrites: true },
    );
  }

  /** Arrow keys, Home and End move between models, as in a tab list. */
  protected onKeydown(event: KeyboardEvent): void {
    const count = this.variants().length;
    const moves: Record<string, number> = {
      ArrowDown: this.selected() + 1,
      ArrowRight: this.selected() + 1,
      ArrowUp: this.selected() - 1,
      ArrowLeft: this.selected() - 1,
      Home: 0,
      End: count - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + count) % count;
    this.selected.set(index);
    const list = event.currentTarget as HTMLElement;
    (list.querySelectorAll<HTMLElement>('[role="tab"]')[index])?.focus();
  }
}
