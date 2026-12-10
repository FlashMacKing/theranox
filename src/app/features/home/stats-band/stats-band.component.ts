import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { StatCounterComponent } from '@shared/ui/stat-counter/stat-counter.component';

interface Stat {
  readonly value: number;
  readonly label: string;
  readonly suffix: string;
}

/** Key figures, all derived from live catalog data — never hard-coded. */
@Component({
  selector: 'tx-stats-band',
  standalone: true,
  imports: [StatCounterComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="band">
      <div class="container band__grid">
        @for (stat of stats(); track stat.label; let i = $index) {
          <tx-stat-counter txReveal [revealDelay]="i * 90" [value]="stat.value" [label]="stat.label" [suffix]="stat.suffix" />
        }
      </div>
    </section>
  `,
  styles: `
    .band { border-block: 1px solid var(--line); }
    .band__grid { display: grid; grid-template-columns: repeat(4, 1fr); }
    .band__grid > * { padding: var(--space-7) var(--space-5); border-left: 1px solid var(--line); }
    .band__grid > *:first-child { border-left: 0; padding-left: 0; }
    @media (max-width: 800px) {
      .band__grid { grid-template-columns: repeat(2, 1fr); }
      .band__grid > * { padding: var(--space-5) var(--space-3); }
      .band__grid > *:nth-child(odd) { border-left: 0; padding-left: 0; }
    }
  `,
})
export class StatsBandComponent {
  private readonly catalog = inject(CatalogStore);
  private readonly t = inject(I18nService).t;

  protected readonly stats = computed<readonly Stat[]>(() => {
    const { divisions, domains, families } = this.catalog.stats();
    const t = this.t();
    return [
      { value: divisions, label: t.stats.divisions, suffix: '' },
      { value: domains, label: t.stats.domains, suffix: '' },
      { value: families, label: t.stats.families, suffix: '+' },
      { value: t.markets.items.length, label: t.stats.markets, suffix: '' },
    ];
  });
}
