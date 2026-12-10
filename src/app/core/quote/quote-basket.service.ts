import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CatalogEntry } from '@core/models/catalog.model';
import { QuoteLine } from '@core/models/quote.model';
import { CatalogStore } from '@core/catalog/catalog.store';
import { StoragePort } from '@core/storage/storage.port';

const STORAGE_KEY = 'quote-basket';
const MAX_QUANTITY = 99;

export interface ResolvedQuoteLine extends QuoteLine {
  readonly entry: CatalogEntry;
}

const clampQuantity = (quantity: number): number =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));

/** RFQ basket: the selection of product families a visitor wants a quote for. */
@Injectable({ providedIn: 'root' })
export class QuoteBasketService {
  private readonly storage = inject(StoragePort);
  private readonly catalog = inject(CatalogStore);

  private readonly state = signal<readonly QuoteLine[]>(this.storage.read<QuoteLine[]>(STORAGE_KEY) ?? []);

  readonly lines = this.state.asReadonly();

  /** Lines joined with catalog data; unknown/stale ids are silently dropped. */
  readonly resolvedLines = computed<readonly ResolvedQuoteLine[]>(() =>
    this.state().flatMap((line) => {
      const entry = this.catalog.entry(line.entryId);
      return entry ? [{ ...line, entry }] : [];
    }),
  );

  readonly count = computed(() => this.resolvedLines().length);
  readonly isEmpty = computed(() => this.count() === 0);
  private readonly ids = computed(() => new Set(this.state().map((l) => l.entryId)));

  constructor() {
    effect(() => this.storage.write(STORAGE_KEY, this.state()));
  }

  has(entryId: string): boolean {
    return this.ids().has(entryId);
  }

  add(entryId: string, quantity = 1): void {
    if (this.has(entryId)) return;
    this.state.update((lines) => [...lines, { entryId, quantity: clampQuantity(quantity) }]);
  }

  remove(entryId: string): void {
    this.state.update((lines) => lines.filter((l) => l.entryId !== entryId));
  }

  toggle(entryId: string): void {
    this.has(entryId) ? this.remove(entryId) : this.add(entryId);
  }

  setQuantity(entryId: string, quantity: number): void {
    this.state.update((lines) =>
      lines.map((l) => (l.entryId === entryId ? { ...l, quantity: clampQuantity(quantity) } : l)),
    );
  }

  clear(): void {
    this.state.set([]);
  }
}
