import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconName } from '@core/models/icon-name.model';
import { ICONS } from './icon.registry';

@Component({
  selector: 'tx-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[style.--icon-size.px]': 'size()' },
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" [attr.stroke-width]="stroke()"
         stroke-linecap="round" stroke-linejoin="round">
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `
    :host { display: inline-flex; flex: none; width: var(--icon-size); height: var(--icon-size); }
    svg { width: 100%; height: 100%; }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  readonly stroke = input(1.5);

  protected readonly paths = computed(() => ICONS[this.name()]);
}
