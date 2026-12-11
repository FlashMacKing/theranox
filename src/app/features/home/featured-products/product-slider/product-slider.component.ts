import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { CatalogEntry } from '@core/models/catalog.model';
import { ProductSlideComponent } from '../product-slide/product-slide.component';
import { SliderControlsComponent } from '../slider-controls/slider-controls.component';

const SWIPE_THRESHOLD_PX = 50;

const prefersReducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Accessible product carousel (WAI-ARIA carousel pattern).
 * Owns the slide index and autoplay; rendering is delegated to the slide and controls components.
 * Autoplay pauses on hover or keyboard focus, and is off by default for reduced-motion users.
 */
@Component({
  selector: 'tx-product-slider',
  standalone: true,
  imports: [ProductSlideComponent, SliderControlsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'region',
    'aria-roledescription': 'carousel',
    '[attr.aria-label]': 't().featured.label',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'onFocusOut($event)',
    '(keydown.arrowleft)': 'previous()',
    '(keydown.arrowright)': 'next()',
  },
  template: `
    <div class="viewport" (pointerdown)="onPointerDown($event)" (pointerup)="onPointerUp($event)" (pointercancel)="pointerStartX = null">
      @for (slide of slides(); track slide.id; let i = $index) {
        <tx-product-slide
          class="slide"
          role="group"
          aria-roledescription="slide"
          [attr.aria-label]="i + 1 + ' / ' + slides().length"
          [attr.aria-hidden]="i !== index()"
          [attr.inert]="i !== index() ? '' : null"
          [class.is-active]="i === index()"
          [entry]="slide"
          [active]="i === index()"
          [eager]="i === 0"
          (quoteRequested)="quoteRequested.emit(slide)"
        />
      }
    </div>

    @if (slides().length > 1) {
      <tx-slider-controls
        [labels]="labels()"
        [index]="index()"
        [autoplay]="playing()"
        [paused]="hovered() || focused()"
        [interval]="interval()"
        (selected)="goTo($event)"
        (previous)="previous()"
        (next)="next()"
        (toggled)="playing.set(!playing())"
        (elapsed)="next()"
      />
    }
    <p class="sr-only" aria-live="polite" aria-atomic="true">{{ announcement() }}</p>
  `,
  styles: `
    :host { display: grid; gap: var(--space-7); }
    :host:focus-visible { outline: none; }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

    /* Every slide shares one grid cell, so the viewport takes the height of the tallest. */
    .viewport { display: grid; touch-action: pan-y; }
    .slide {
      grid-area: 1 / 1;
      opacity: 0; visibility: hidden;
      transform: translateX(24px);
      transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out), visibility 0s linear 0.6s;
    }
    .slide.is-active {
      opacity: 1; visibility: visible; transform: none;
      transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out), visibility 0s;
    }
    @media (prefers-reduced-motion: reduce) {
      .slide, .slide.is-active { transition: none; transform: none; }
    }
  `,
})
export class ProductSliderComponent {
  readonly slides = input.required<readonly CatalogEntry[]>();
  /** Time each slide stays on screen while autoplaying, in milliseconds. */
  readonly interval = input(7000);
  readonly quoteRequested = output<CatalogEntry>();

  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;

  protected readonly index = signal(0);
  protected readonly playing = signal(!prefersReducedMotion());
  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected pointerStartX: number | null = null;

  protected readonly labels = computed(() => this.slides().map((s) => this.i18n.localize(s.product.name)));
  protected readonly announcement = computed(() =>
    this.playing() ? '' : `${this.labels()[this.index()] ?? ''} — ${this.index() + 1} / ${this.slides().length}`,
  );

  constructor() {
    // Keep the index valid if the slide list shrinks.
    effect(
      () => {
        const count = this.slides().length;
        if (this.index() >= count) this.index.set(Math.max(0, count - 1));
      },
      { allowSignalWrites: true },
    );
  }

  goTo(i: number): void {
    const count = this.slides().length;
    if (count) this.index.set(((i % count) + count) % count);
  }

  next(): void {
    this.goTo(this.index() + 1);
  }

  previous(): void {
    this.goTo(this.index() - 1);
  }

  protected onFocusOut(event: FocusEvent): void {
    const host = event.currentTarget as HTMLElement;
    if (!host.contains(event.relatedTarget as Node | null)) this.focused.set(false);
  }

  protected onPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') this.pointerStartX = event.clientX;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.pointerStartX === null) return;
    const delta = event.clientX - this.pointerStartX;
    this.pointerStartX = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    if (delta < 0) this.next();
    else this.previous();
  }
}
