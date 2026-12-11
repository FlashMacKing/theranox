import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '@shared/directives/reveal.directive';

@Component({
  selector: 'tx-section-heading',
  standalone: true,
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-centered]': "align() === 'center'" },
  template: `
    @if (eyebrow()) {
      <p class="eyebrow mono" txReveal>
        @if (index()) { <span class="eyebrow__index">{{ index() }}</span> }
        {{ eyebrow() }}
      </p>
    }
    <h2 class="title" txReveal [revealDelay]="80">{{ title() }}</h2>
    @if (lead()) {
      <p class="lead" txReveal [revealDelay]="160">{{ lead() }}</p>
    }
  `,
  styles: `
    :host { display: grid; gap: var(--space-4); max-width: 760px; }
    :host(.is-centered) { margin-inline: auto; text-align: center; justify-items: center; }
    .eyebrow {
      display: inline-flex; align-items: center; gap: var(--space-3);
      font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: 0.16em; color: var(--accent);
    }
    .eyebrow::before { content: ''; width: 28px; height: 1px; background: currentColor; }
    :host(.is-centered) .eyebrow::after { content: ''; width: 28px; height: 1px; background: currentColor; }
    .eyebrow__index { color: var(--text-lo); }
    .title { font-size: clamp(1.75rem, 1.3rem + 1.8vw, 2.6rem); }
    .lead { font-size: var(--fs-lg); color: var(--text); max-width: 62ch; }
  `,
})
export class SectionHeadingComponent {
  readonly eyebrow = input<string>();
  readonly index = input<string>();
  readonly title = input.required<string>();
  readonly lead = input<string>();
  readonly align = input<'start' | 'center'>('start');
}
