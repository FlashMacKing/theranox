import { InjectionToken } from '@angular/core';

export interface CompanyInfo {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly address: string;
  readonly country: string;
}

/**
 * Corporate contact details.
 * TODO(theranox): replace the placeholder values with the real ones before going live.
 */
export const COMPANY_INFO = new InjectionToken<CompanyInfo>('COMPANY_INFO', {
  providedIn: 'root',
  factory: () => ({
    name: 'THERANOX',
    email: 'contact@theranox.com',
    phone: '+33 (0)1 00 00 00 00',
    phoneHref: '+33100000000',
    address: 'Paris, France',
    country: 'France',
  }),
});
