import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { OverlayStateService } from '@core/ui-state/overlay-state.service';
import { CommandPaletteComponent } from '@layout/command-palette/command-palette.component';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';
import { MobileDrawerComponent } from '@layout/mobile-drawer/mobile-drawer.component';

const ANCHOR_OFFSET_PX = 110;

/** Application shell: global chrome + routed content. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, MobileDrawerComponent, CommandPaletteComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <tx-header />
    <tx-mobile-drawer />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <tx-footer />
    <tx-command-palette />
  `,
  styles: `
    :host { display: flex; flex-direction: column; min-height: 100dvh; }
    main { flex: 1; outline: none; }
  `,
})
export class AppComponent {
  private readonly overlays = inject(OverlayStateService);
  private readonly document = inject(DOCUMENT);

  constructor() {
    // Keep anchored targets (e.g. #product-slug) clear of the fixed header.
    inject(ViewportScroller).setOffset([0, ANCHOR_OFFSET_PX]);

    effect(() => this.document.body.classList.toggle('is-locked', this.overlays.anyOpen()));

    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.overlays.close());
  }
}
