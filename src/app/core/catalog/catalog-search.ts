import { CatalogEntry, DivisionId, Domain } from '@core/models/catalog.model';
import { LocalizedText } from '@core/models/i18n.model';
import { normalizeForSearch } from '@core/utils/slugify';

export interface CatalogFilter {
  readonly query: string;
  readonly divisionId: DivisionId | null;
  readonly domainSlug: string | null;
}

export const EMPTY_FILTER: CatalogFilter = { query: '', divisionId: null, domainSlug: null };

const both = (t: LocalizedText | undefined): string => (t ? `${t.fr} ${t.en}` : '');

const tokenize = (query: string): string[] => normalizeForSearch(query).split(/\s+/).filter(Boolean);

/**
 * Scores a haystack against query tokens. Every token must match (AND semantics);
 * word-start matches weigh more than mid-word matches. Returns 0 when not matching.
 */
export const scoreText = (haystack: string, tokens: readonly string[]): number => {
  let score = 0;
  for (const token of tokens) {
    const index = haystack.indexOf(token);
    if (index === -1) return 0;
    const atWordStart = index === 0 || /[\s(\-/&]/.test(haystack[index - 1]);
    score += atWordStart ? 3 : 1;
  }
  return score;
};

/** Model names and references (e.g. "Tunnel air shower", "DA1475TU") make a family findable by its models. */
const variantText = (e: CatalogEntry): string =>
  (e.product.details?.variants ?? [])
    .map((v) => [both(v.name), ...(v.specs?.models ?? []).map((m) => (typeof m === 'string' ? m : both(m)))].join(' '))
    .join(' ');

const entryHaystack = (e: CatalogEntry): string =>
  normalizeForSearch(
    [
      both(e.product.name),
      both(e.product.category),
      both(e.domain.name),
      e.domain.headline,
      e.domain.code,
      variantText(e),
    ].join(' '),
  );

const domainHaystack = (d: Domain): string =>
  normalizeForSearch([both(d.name), d.headline, d.code, both(d.summary)].join(' '));

/** Product names weigh double so exact family hits surface first. */
const entryScore = (e: CatalogEntry, tokens: readonly string[]): number =>
  scoreText(normalizeForSearch(both(e.product.name)), tokens) * 2 + scoreText(entryHaystack(e), tokens);

export const filterEntries = (
  entries: readonly CatalogEntry[],
  filter: CatalogFilter,
): readonly CatalogEntry[] => {
  const scoped = entries.filter(
    (e) =>
      (!filter.divisionId || e.division.id === filter.divisionId) &&
      (!filter.domainSlug || e.domain.slug === filter.domainSlug),
  );
  const tokens = tokenize(filter.query);
  if (!tokens.length) return scoped;

  return scoped
    .map((entry) => ({ entry, score: entryScore(entry, tokens) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry);
};

export const searchDomains = (domains: readonly Domain[], query: string): readonly Domain[] => {
  const tokens = tokenize(query);
  if (!tokens.length) return domains;
  return domains
    .map((domain) => ({ domain, score: scoreText(domainHaystack(domain), tokens) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.domain);
};
