import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { IconComponent } from '@shared/ui/icon/icon.component';

/**
 * Slider navigation: numbered tabs with a live progress bar, play/pause and prev/next.
 * Stateless — the parent owns the index and the play state.
 */
@Component({
  selector: 'tx-slider-controls',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tabs" role="group" [attr.aria-label]="t().featured.label">
      @for (label of labels(); track label; let i = $index) {
        <button
          type="button"
          class="tab"
          [class.is-current]="i === index()"
          [attr.aria-current]="i === index() ? 'true' : null"
          [attr.aria-label]="t().featured.slide + ' ' + (i + 1) + ' ' + t().featured.of + ' ' + count() + ' — ' + label"
          (click)="selected.emit(i)"
        >
          <span class="tab__index mono">{{ (i + 1).toString().padStart(2, '0') }}</span>
          <span class="tab__label">{{ label }}</span>
          <span class="tab__track" aria-hidden="true">
            @if (i === index()) {
              <!-- Re-created on every slide change, which restarts the CSS timer. -->
              @for (run of [index()]; track run) {
                <span
                  class="tab__bar"
                  [class.is-timed]="autoplay()"
                  [class.is-paused]="paused()"
                  [style.animation-duration.ms]="interval()"
                  (animationend)="elapsed.emit()"
                ></span>
              }
            }
          </span>
        </button>
      }
    </div>

    <div class="buttons">
      <button type="button" class="round" [attr.aria-label]="autoplay() ? t().featured.pause : t().featured.play" (click)="toggled.emit()">
        <tx-icon [name]="autoplay() ? 'pause' : 'play'" [size]="16" />
      </button>
      <button type="button" class="round" [attr.aria-label]="t().featured.previous" (click)="previous.emit()">
        <tx-icon name="chevron-left" [size]="20" />
      </button>
      <button type="button" class="round round--primary" [attr.aria-label]="t().featured.next" (click)="next.emit()">
        <tx-icon name="chevron-right" [size]="20" />
      </button>
    </div>
  `,
  styleUrl: './slider-controls.component.scss',
})
export class SliderControlsComponent {
  /** Short label of each slide (the product name). */
  readonly labels = input.required<readonly string[]>();
  readonly index = input.required<number>();
  readonly autoplay = input(true);
  /** Timer temporarily on hold (hover, focus) without leaving autoplay. */
  readonly paused = input(false);
  readonly interval = input(7000);

  readonly selected = output<number>();
  readonly previous = output<void>();
  readonly next = output<void>();
  readonly toggled = output<void>();
  /** The current slide's timer ran out. */
  readonly elapsed = output<void>();

  protected readonly t = inject(I18nService).t;
  protected readonly count = computed(() => this.labels().length);
}
