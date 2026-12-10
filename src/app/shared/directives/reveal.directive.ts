import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

/**
 * Fades/slides an element in the first time it enters the viewport.
 * Pure CSS transition (see `.tx-reveal` in styles.scss); one shared observer per element.
 */
@Directive({
  selector: '[txReveal]',
  standalone: true,
  host: { class: 'tx-reveal', '[style.--reveal-delay.ms]': 'revealDelay()' },
})
export class RevealDirective implements OnDestroy {
  readonly revealDelay = input(0);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const element = this.host.nativeElement;
      if (typeof IntersectionObserver === 'undefined') {
        element.classList.add('is-revealed');
        return;
      }
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          element.classList.add('is-revealed');
          this.observer?.disconnect();
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
      );
      this.observer.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
