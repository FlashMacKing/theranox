import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SectionHeadingComponent } from '@shared/ui/section-heading/section-heading.component';

/** Four-step method, drawn as a signal trace running across the steps. */
@Component({
  selector: 'tx-process-section',
  standalone: true,
  imports: [SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section process">
      <div class="container">
        <tx-section-heading align="center" [eyebrow]="t().process.eyebrow" [title]="t().process.title" />
        <ol class="steps">
          <span class="steps__trace" aria-hidden="true"></span>
          @for (step of t().process.steps; track step.title; let i = $index) {
            <li class="step" txReveal [revealDelay]="i * 120">
              <span class="step__node mono">{{ i + 1 }}</span>
              <h3 class="step__title">{{ step.title }}</h3>
              <p class="step__text">{{ step.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .steps { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-5); margin-top: var(--space-8); }
    .steps__trace { position: absolute; top: 27px; left: 12.5%; right: 12.5%; height: 1px; overflow: hidden;
      background: var(--line-strong); }
    .step { position: relative; display: grid; justify-items: center; gap: var(--space-3); text-align: center; }
    .step__node { display: grid; place-items: center; width: 56px; height: 56px; margin-bottom: var(--space-3);
      border-radius: 50%; border: 1px solid var(--line-strong); background: var(--ink-950); color: var(--text-hi); font-size: var(--fs-lg);
      box-shadow: 0 0 0 6px var(--ink-950); }
    .step__title { font-size: var(--fs-xl); }
    .step__text { font-size: var(--fs-sm); max-width: 28ch; }
    @media (max-width: 800px) {
      .steps { grid-template-columns: 1fr 1fr; row-gap: var(--space-7); }
      .steps__trace { display: none; }
    }
  `,
})
export class ProcessSectionComponent {
  protected readonly t = inject(I18nService).t;
}
