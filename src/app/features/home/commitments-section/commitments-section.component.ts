import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { SectionHeadingComponent } from '@shared/ui/section-heading/section-heading.component';

/** THERANOX's commitments as simple benefit cards. */
@Component({
  selector: 'tx-commitments-section',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container wrap">
        <tx-section-heading align="center" [eyebrow]="t().commitments.eyebrow" [title]="t().commitments.title" [lead]="t().commitments.lead" />
        <ul class="grid" [style.--cols]="items().length > 3 ? 3 : items().length">
          @for (item of items(); track item.title; let i = $index) {
            <li class="card" txReveal [revealDelay]="i * 80">
              <span class="card__icon"><tx-icon [name]="item.icon" [size]="22" [stroke]="1.5" /></span>
              <h3 class="card__title">{{ item.title }}</h3>
              <p class="card__text">{{ item.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .wrap { display: grid; gap: var(--space-7); }
    .grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: var(--space-5); }
    .card { display: grid; align-content: start; gap: var(--space-3); padding: var(--space-6); border-radius: var(--radius-lg); background: var(--ink-900); }
    .card__icon { display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: var(--space-2);
      border-radius: var(--radius-md); background: var(--ink-950); color: var(--cyan); box-shadow: var(--shadow-card); }
    .card__title { font-size: var(--fs-lg); }
    .card__text { font-size: var(--fs-sm); color: var(--text); }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class CommitmentsSectionComponent {
  /** Indexes of the commitments to show; all of them when omitted. */
  readonly pick = input<readonly number[]>();

  protected readonly t = inject(I18nService).t;

  protected readonly items = computed(() => {
    const all = this.t().commitments.items;
    const pick = this.pick();
    return pick ? pick.map((i) => all[i]).filter((item) => item !== undefined) : all;
  });
}
