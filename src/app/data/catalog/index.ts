import { Division, Domain } from '@core/models/catalog.model';
import { ADVANCED_TECHNOLOGIES_DOMAINS } from './advanced-technologies.domains';
import { CLEANROOM_DOMAINS } from './cleanroom/cleanroom.domains';
import { ALL_DIVISIONS } from './divisions.data';
import { LIFE_SCIENCE_DOMAINS } from './life-science.domains';
import { NUCLEAR_DOMAINS } from './nuclear/nuclear.domains';

const ALL_DOMAINS: readonly Domain[] = [
  ...LIFE_SCIENCE_DOMAINS,
  ...ADVANCED_TECHNOLOGIES_DOMAINS,
  ...CLEANROOM_DOMAINS,
  ...NUCLEAR_DOMAINS,
];

/** Divisions shown on the site: set `hidden: true` on a division in divisions.data.ts to take it offline. */
export const DIVISIONS: readonly Division[] = ALL_DIVISIONS.filter((division) => !division.hidden);

const visible = new Set(DIVISIONS.map((division) => division.id));

/** Domains of hidden divisions are dropped too, so their pages, search results and links disappear. */
export const DOMAINS: readonly Domain[] = ALL_DOMAINS.filter((domain) => visible.has(domain.divisionId));
