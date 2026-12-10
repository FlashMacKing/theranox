import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Router } from '@angular/router';
import { filterEntries, searchDomains, EMPTY_FILTER } from '@core/catalog/catalog-search';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { Accent } from '@core/models/catalog.model';
import { OverlayStateService } from '@core/ui-state/overlay-state.service';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PaletteItem, domainToPaletteItem, entryToPaletteItem } from './palette-item.model';

const MAX_DOMAINS = 4;
const MAX_PRODUCTS = 8;

/** ⌘K / Ctrl+K spotlight search across domains and product families. */
@Component({
  selector: 'tx-command-palette',
  standalone: true,
  imports: [NgTemplateOutlet, LocalizePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-open]': 'overlays.paletteOpen()',
    '(document:keydown)': 'onGlobalKeydown($event)',
  },
  templateUrl: './command-palette.component.html',
  styleUrl: './command-palette.component.scss',
})
export class CommandPaletteComponent {
  protected readonly overlays = inject(OverlayStateService);
  protected readonly t = inject(I18nService).t;
  private readonly catalog = inject(CatalogStore);
  private readonly router = inject(Router);
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');

  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  private readonly accentByDivision = computed(
    () => new Map(this.catalog.divisions().map((d) => [d.id, d.accent] as const)),
  );

  protected readonly domainItems = computed<readonly PaletteItem[]>(() =>
    searchDomains(this.catalog.domains(), this.query())
      .slice(0, MAX_DOMAINS)
      .map((d) => domainToPaletteItem(d, this.accentByDivision().get(d.divisionId) ?? ('tech' as Accent))),
  );

  protected readonly productItems = computed<readonly PaletteItem[]>(() =>
    this.query().trim()
      ? filterEntries(this.catalog.entries(), { ...EMPTY_FILTER, query: this.query() })
          .slice(0, MAX_PRODUCTS)
          .map(entryToPaletteItem)
      : [],
  );

  /** Flat list backing keyboard navigation (domains first, then products). */
  protected readonly items = computed(() => [...this.domainItems(), ...this.productItems()]);

  constructor() {
    effect(() => {
      if (!this.overlays.paletteOpen()) return;
      // Wait for the visibility transition to start before focusing.
      setTimeout(() => this.input()?.nativeElement.focus(), 30);
    });
  }

  protected onQuery(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  protected onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.overlays.toggle('palette');
      return;
    }
    if (!this.overlays.paletteOpen()) return;

    const count = this.items().length;
    switch (event.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (count) this.activeIndex.update((i) => (i + 1) % count);
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (count) this.activeIndex.update((i) => (i - 1 + count) % count);
        break;
      case 'Enter': {
        const item = this.items()[this.activeIndex()];
        if (item) {
          event.preventDefault();
          this.select(item);
        }
        break;
      }
    }
  }

  protected indexOf(item: PaletteItem): number {
    return this.items().indexOf(item);
  }

  protected select(item: PaletteItem): void {
    this.close();
    void this.router.navigate([...item.route], item.fragment ? { fragment: item.fragment } : {});
  }

  protected close(): void {
    this.overlays.close();
    this.query.set('');
    this.activeIndex.set(0);
  }
}
