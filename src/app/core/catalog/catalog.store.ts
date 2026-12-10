import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  CatalogEntry,
  Division,
  DivisionId,
  Domain,
  catalogEntryId,
} from '@core/models/catalog.model';
import { CatalogRepository } from './catalog.repository';

export interface CatalogStats {
  readonly divisions: number;
  readonly domains: number;
  readonly families: number;
}

/**
 * Read-model facade over the catalog repository.
 * Exposes signals and lookups; components never talk to the repository directly.
 */
@Injectable({ providedIn: 'root' })
export class CatalogStore {
  private readonly repository = inject(CatalogRepository);

  readonly divisions = toSignal(this.repository.divisions(), { initialValue: [] as readonly Division[] });
  readonly domains = toSignal(this.repository.domains(), { initialValue: [] as readonly Domain[] });

  readonly entries = computed<readonly CatalogEntry[]>(() => {
    const divisionsById = new Map(this.divisions().map((d) => [d.id, d] as const));
    return this.domains().flatMap((domain) => {
      const division = divisionsById.get(domain.divisionId);
      if (!division) return [];
      return domain.products.map((product) => ({
        id: catalogEntryId(domain.slug, product.slug),
        product,
        domain,
        division,
      }));
    });
  });

  readonly stats = computed<CatalogStats>(() => ({
    divisions: this.divisions().length,
    domains: this.domains().length,
    families: this.entries().length,
  }));

  private readonly entriesById = computed(() => new Map(this.entries().map((e) => [e.id, e] as const)));

  division(id: DivisionId): Division | undefined {
    return this.divisions().find((d) => d.id === id);
  }

  domain(slug: string): Domain | undefined {
    return this.domains().find((d) => d.slug === slug);
  }

  domainsOf(divisionId: DivisionId): readonly Domain[] {
    return this.domains().filter((d) => d.divisionId === divisionId);
  }

  familyCountOf(divisionId: DivisionId): number {
    return this.domainsOf(divisionId).reduce((total, d) => total + d.products.length, 0);
  }

  entry(id: string): CatalogEntry | undefined {
    return this.entriesById().get(id);
  }

  /** Entry that has a full product sheet, or `undefined`. */
  productSheet(domainSlug: string, productSlug: string): CatalogEntry | undefined {
    const entry = this.entry(catalogEntryId(domainSlug, productSlug));
    return entry?.product.details ? entry : undefined;
  }
}
