import { Domain } from '@core/models/catalog.model';
import { ADVANCED_TECHNOLOGIES_DOMAINS } from './advanced-technologies.domains';
import { LIFE_SCIENCE_DOMAINS } from './life-science.domains';

export { DIVISIONS } from './divisions.data';

export const DOMAINS: readonly Domain[] = [...LIFE_SCIENCE_DOMAINS, ...ADVANCED_TECHNOLOGIES_DOMAINS];
