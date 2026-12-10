import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { SectionHeadingComponent } from '@shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'tx-commitments-section',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container">
        <tx-section-heading index="03" [eyebrow]="t().commitments.eyebrow" [title]="t().commitments.title" [lead]="t().commitments.lead" />
        <ul class="grid">
          @for (item of t().commitments.items; track item.title; let i = $index) {
            <li class="cell" txReveal [revealDelay]="i * 80">
              <span class="cell__num mono">0{{ i + 1 }}</span>
              <span class="cell__icon"><tx-icon [name]="item.icon" [size]="24" [stroke]="1.4" /></span>
              <h3 class="cell__title">{{ item.title }}</h3>
              <p class="cell__text">{{ item.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .grid {
      position: relative; display: grid; grid-template-columns: repeat(5, 1fr); margin-top: var(--space-8);
      border: 1px solid var(--line); border-radius: var(--radius-lg); overflow: hidden;
    }
    .cell { display: grid; align-content: start; gap: var(--space-3); padding: var(--space-6) var(--space-5); border-left: 1px solid var(--line); min-height: 300px; }
    .cell:first-child { border-left: 0; }
    .cell__num { font-size: var(--fs-xs); color: var(--text-lo); }
    .cell__icon { display: grid; place-items: center; width: 52px; height: 52px; margin-block: var(--space-4);
      border-radius: 50%; border: 1px solid rgba(var(--cyan-rgb), .35); color: var(--cyan); }
    .cell__title { font-size: var(--fs-lg); }
    .cell__text { font-size: var(--fs-sm); }
    @media (max-width: 1100px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
      .cell { border-top: 1px solid var(--line); min-height: 0; }
      .cell:nth-child(odd) { border-left: 0; }
    }
    @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } .cell { border-left: 0; } }
  `,
})
export class CommitmentsSectionComponent {
  protected readonly t = inject(I18nService).t;
}
