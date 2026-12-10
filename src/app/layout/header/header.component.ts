import {
  ChangeDetectionStrategy,
  Component,
  NgZone,
  OnDestroy,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { OverlayStateService } from '@core/ui-state/overlay-state.service';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { LanguageSwitchComponent } from '../language-switch/language-switch.component';
import { MegaMenuComponent } from '../mega-menu/mega-menu.component';
import { QuoteIndicatorComponent } from '../quote-indicator/quote-indicator.component';
import { SearchTriggerComponent } from '../search-trigger/search-trigger.component';

const SCROLL_THRESHOLD = 24;

@Component({
  selector: 'tx-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    IconComponent,
    BrandLogoComponent,
    LanguageSwitchComponent,
    MegaMenuComponent,
    QuoteIndicatorComponent,
    SearchTriggerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-scrolled]': 'scrolled()' },
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  protected readonly t = inject(I18nService).t;
  protected readonly overlays = inject(OverlayStateService);
  protected readonly scrolled = signal(false);
  protected readonly megaOpen = signal(false);

  private readonly zone = inject(NgZone);
  private readonly onScroll = (): void => {
    const next = window.scrollY > SCROLL_THRESHOLD;
    // Only re-enter the zone when the state actually flips.
    if (next !== this.scrolled()) this.zone.run(() => this.scrolled.set(next));
  };

  constructor() {
    afterNextRender(() => {
      this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
      this.onScroll();
    });
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') window.removeEventListener('scroll', this.onScroll);
  }

  protected openMega(): void {
    this.megaOpen.set(true);
  }

  protected closeMega(): void {
    this.megaOpen.set(false);
  }

  /**
   * Mouse users already opened the menu on hover, so a click must not close it again.
   * Keyboard (detail === 0) and touch activations toggle it.
   */
  protected onTriggerClick(event: MouseEvent): void {
    const hoverOpened = event.detail > 0 && window.matchMedia('(hover: hover)').matches;
    if (hoverOpened) this.openMega();
    else this.megaOpen.update((open) => !open);
  }

  protected onMegaFocusOut(event: FocusEvent): void {
    const container = event.currentTarget as HTMLElement;
    if (!container.contains(event.relatedTarget as Node | null)) this.closeMega();
  }
}
