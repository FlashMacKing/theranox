import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { ProductImage } from '@core/models/catalog.model';

/** Main image + thumbnail strip. Thumbnails are real buttons, so it works with keyboard. */
@Component({
  selector: 'tx-product-gallery',
  standalone: true,
  imports: [LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (current(); as image) {
      <figure class="stage">
        <img [src]="image.src" [alt]="image.alt | localize" [width]="image.width" [height]="image.height"
             fetchpriority="high" />
      </figure>
    }
    @if (images().length > 1) {
      <div class="thumbs" role="group" [attr.aria-label]="t().product.gallery">
        @for (image of images(); track image.src) {
          <button type="button" class="thumb" [class.is-active]="$index === selected()"
                  [attr.aria-pressed]="$index === selected()"
                  [attr.aria-label]="t().product.showImage + ' ' + ($index + 1)"
                  (click)="selected.set($index)">
            <img [src]="image.src" alt="" loading="lazy" [width]="image.width" [height]="image.height" />
          </button>
        }
      </div>
    }
  `,
  styles: `
    :host { display: grid; gap: var(--space-3); }
    .stage { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; aspect-ratio: 4 / 3; margin: 0; padding: var(--space-4);
      border: 1px solid var(--line); border-radius: var(--radius-lg); background: #fff; overflow: hidden; }
    .stage img { width: 100%; height: 100%; min-height: 0; object-fit: contain; animation: fade 300ms var(--ease-out); }
    .thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: var(--space-2); }
    .thumb { aspect-ratio: 4 / 3; padding: 4px; border: 1px solid var(--line); border-radius: var(--radius-sm);
      background: #fff; opacity: .7; transition: opacity var(--dur-fast), border-color var(--dur-fast); }
    .thumb img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: contain; }
    .thumb:hover { opacity: 1; }
    .thumb.is-active { opacity: 1; border-color: var(--accent); box-shadow: 0 0 0 2px rgba(var(--accent-rgb), .2); }
    @keyframes fade { from { opacity: 0; } }
  `,
})
export class ProductGalleryComponent {
  readonly images = input.required<readonly ProductImage[]>();

  protected readonly t = inject(I18nService).t;
  protected readonly selected = signal(0);
  protected readonly current = computed(() => this.images()[this.selected()] ?? this.images()[0]);

  constructor() {
    // Back to the first image when the router reuses the component for another product.
    effect(() => {
      this.images();
      this.selected.set(0);
    }, { allowSignalWrites: true });
  }
}
