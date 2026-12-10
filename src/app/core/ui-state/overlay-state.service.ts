import { Injectable, computed, signal } from '@angular/core';

export type Overlay = 'palette' | 'drawer' | null;

/** Single source of truth for global overlays: only one may be open at a time. */
@Injectable({ providedIn: 'root' })
export class OverlayStateService {
  private readonly active = signal<Overlay>(null);

  readonly paletteOpen = computed(() => this.active() === 'palette');
  readonly drawerOpen = computed(() => this.active() === 'drawer');
  readonly anyOpen = computed(() => this.active() !== null);

  open(overlay: Exclude<Overlay, null>): void {
    this.active.set(overlay);
  }

  toggle(overlay: Exclude<Overlay, null>): void {
    this.active.update((current) => (current === overlay ? null : overlay));
  }

  close(): void {
    this.active.set(null);
  }
}
