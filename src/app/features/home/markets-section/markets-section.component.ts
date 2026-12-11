import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { MarqueeComponent } from '@shared/ui/marquee/marquee.component';
import { SectionHeadingComponent } from '@shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'tx-markets-section',
  standalone: true,
  imports: [MarqueeComponent, SectionHeadingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section markets">
      <div class="container">
        <tx-section-heading align="center" [eyebrow]="t().markets.eyebrow" [title]="t().markets.title" />
      </div>
      <tx-marquee class="markets__ticker" [items]="t().markets.items" />
    </section>
  `,
  styles: `
    .markets { border-block: 1px solid var(--line); overflow: hidden; }
    .markets__ticker { margin-top: var(--space-7); }
  `,
})
export class MarketsSectionComponent {
  protected readonly t = inject(I18nService).t;
}
