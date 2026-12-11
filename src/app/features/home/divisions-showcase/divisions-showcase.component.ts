import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { SectionHeadingComponent } from '@shared/ui/section-heading/section-heading.component';
import { DivisionPanelComponent } from './division-panel.component';

@Component({
  selector: 'tx-divisions-showcase',
  standalone: true,
  imports: [SectionHeadingComponent, DivisionPanelComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container showcase">
        <tx-section-heading align="center" [eyebrow]="t().divisions.eyebrow" [title]="t().divisions.title" [lead]="t().divisions.lead" />
        <div class="showcase__grid">
          @for (division of catalog.divisions(); track division.id; let i = $index) {
            <div class="showcase__cell" txReveal [revealDelay]="i * 140">
              <tx-division-panel [division]="division" />
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .showcase { display: grid; gap: var(--space-7); }
    .showcase__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); max-width: 1180px; width: 100%; margin-inline: auto; }
    @media (max-width: 900px) { .showcase__grid { grid-template-columns: 1fr; } }
  `,
})
export class DivisionsShowcaseComponent {
  protected readonly catalog = inject(CatalogStore);
  protected readonly t = inject(I18nService).t;
}
