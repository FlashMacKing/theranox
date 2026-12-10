import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Infinite, pausable horizontal ticker. Items are duplicated once for a seamless loop. */
@Component({
  selector: 'tx-marquee',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="track" [class.is-reverse]="reverse()" [style.--duration.s]="duration()">
      @for (copy of [0, 1]; track copy) {
        <ul class="group" [attr.aria-hidden]="copy === 1 ? 'true' : null">
          @for (item of items(); track item) {
            <li class="item"><span class="dot" aria-hidden="true"></span>{{ item }}</li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    :host { display: block; overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
    .track { display: flex; width: max-content; animation: scroll var(--duration) linear infinite; }
    :host:hover .track { animation-play-state: paused; }
    .track.is-reverse { animation-direction: reverse; }
    .group { display: flex; flex: none; }
    .item {
      display: inline-flex; align-items: center; gap: var(--space-4); padding-inline: var(--space-6);
      font-family: var(--font-display); font-size: var(--fs-2xl); font-weight: 500; color: var(--text); white-space: nowrap;
    }
    .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--cyan); }
    @keyframes scroll { to { transform: translateX(-50%); } }
  `,
})
export class MarqueeComponent {
  readonly items = input.required<readonly string[]>();
  readonly duration = input(40);
  readonly reverse = input(false);
}
