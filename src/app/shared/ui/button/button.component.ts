import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'link' | 'inverse' | 'ghost-inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Attribute component so native semantics (`<a routerLink>`, `<button type>`) are preserved.
 * Usage: `<a txButton variant="primary" routerLink="/quote">…</a>`
 */
@Component({
  selector: 'a[txButton], button[txButton]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'tx-btn',
    '[class.tx-btn--primary]': "variant() === 'primary'",
    '[class.tx-btn--ghost]': "variant() === 'ghost'",
    '[class.tx-btn--outline]': "variant() === 'outline'",
    '[class.tx-btn--link]': "variant() === 'link'",
    '[class.tx-btn--inverse]': "variant() === 'inverse'",
    '[class.tx-btn--ghost-inverse]': "variant() === 'ghost-inverse'",
    '[class.tx-btn--sm]': "size() === 'sm'",
    '[class.tx-btn--lg]': "size() === 'lg'",
  },
  template: `<ng-content />`,
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
}
