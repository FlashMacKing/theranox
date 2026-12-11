import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { RouterLink } from '@angular/router';

export interface Crumb {
  readonly label: string;
  readonly link?: string | string[];
}

@Component({
  selector: 'tx-breadcrumb',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [attr.aria-label]="t().nav.breadcrumb">
      <ol class="crumbs mono">
        @for (crumb of items(); track crumb.label; let last = $last) {
          <li>
            @if (crumb.link && !last) {
              <a [routerLink]="crumb.link">{{ crumb.label }}</a>
            } @else {
              <span [attr.aria-current]="last ? 'page' : null">{{ crumb.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    .crumbs { display: flex; flex-wrap: wrap; gap: var(--space-2); font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: .12em; color: var(--text-lo); }
    li { display: inline-flex; align-items: center; gap: var(--space-2); }
    li + li::before { content: '/'; opacity: .5; }
    a:hover { color: var(--accent); }
    [aria-current] { color: var(--text); }
  `,
})
export class BreadcrumbComponent {
  readonly items = input.required<readonly Crumb[]>();
  protected readonly t = inject(I18nService).t;
}
