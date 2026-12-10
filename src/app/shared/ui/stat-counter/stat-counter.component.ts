import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

const DURATION_MS = 1600;
const easeOutExpo = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Number that counts up from zero the first time it scrolls into view. */
@Component({
  selector: 'tx-stat-counter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="value">{{ display() }}<span class="suffix">{{ suffix() }}</span></span>
    <span class="label mono">{{ label() }}</span>
  `,
  styles: `
    :host { display: grid; gap: var(--space-2); }
    .value { font-family: var(--font-display); font-size: var(--fs-3xl); font-weight: 600; color: var(--text-hi); line-height: 1; font-variant-numeric: tabular-nums; }
    .suffix { color: var(--accent); }
    .label { font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: .14em; color: var(--text-lo); }
  `,
})
export class StatCounterComponent implements OnDestroy {
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  readonly suffix = input('');

  protected readonly display = signal(0);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly started = signal(false);
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor() {
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') {
        this.started.set(true);
        return;
      }
      this.observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return;
        this.started.set(true);
        this.observer?.disconnect();
      });
      this.observer.observe(this.host.nativeElement);
    });

    effect(() => {
      if (this.started()) this.animateTo(this.value());
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  private animateTo(target: number): void {
    const start = performance.now();
    const tick = (now: number): void => {
      const progress = Math.min(1, (now - start) / DURATION_MS);
      this.display.set(Math.round(target * easeOutExpo(progress)));
      if (progress < 1) this.frame = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(tick);
  }
}
