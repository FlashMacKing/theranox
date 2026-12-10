import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Accent } from '@core/models/catalog.model';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { BreadcrumbComponent, Crumb } from '../breadcrumb/breadcrumb.component';

/** Hero band shared by every inner page. Extra content (stats, actions) is projected. */
@Component({
  selector: 'tx-page-hero',
  standalone: true,
  imports: [BreadcrumbComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-accent]': 'accent()' },
  template: `
    <section class="hero">
      <div class="container hero__inner">
        @if (crumbs().length) { <tx-breadcrumb [items]="crumbs()" txReveal /> }
        <div class="hero__head">
          @if (eyebrow()) { <p class="hero__eyebrow mono" txReveal [revealDelay]="60">{{ eyebrow() }}</p> }
          <h1 class="hero__title" txReveal [revealDelay]="120">{{ title() }}</h1>
          @if (lead()) { <p class="hero__lead" txReveal [revealDelay]="200">{{ lead() }}</p> }
        </div>
        <div txReveal [revealDelay]="280"><ng-content /></div>
      </div>
    </section>
  `,
  styles: `
    .hero { position: relative; overflow: hidden; padding: calc(var(--header-h) + var(--space-8)) 0 var(--space-8); border-bottom: 1px solid var(--line); background: linear-gradient(180deg, #eaf2ff 0%, var(--ink-950) 100%); }
    .hero__inner { position: relative; display: grid; gap: var(--space-6); }
    .hero__head { display: grid; gap: var(--space-4); max-width: 880px; }
    .hero__eyebrow { font-size: var(--fs-xs); letter-spacing: .16em; text-transform: uppercase; color: var(--accent); }
    .hero__title { font-size: var(--fs-3xl); }
    .hero__lead { font-size: var(--fs-lg); max-width: 68ch; }
  `,
})
export class PageHeroComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>();
  readonly lead = input<string>();
  readonly accent = input<Accent | null>(null);
  readonly crumbs = input<readonly Crumb[]>([]);
}
