import { InjectionToken } from '@angular/core';

export interface CompanyInfo {
  readonly name: string;
  readonly email: string;
  readonly address: string;
  readonly country: string;
}

/**
 * Corporate contact details.
 * No phone number is published for now: visitors reach THERANOX by email or the quote form.
 */
export const COMPANY_INFO = new InjectionToken<CompanyInfo>('COMPANY_INFO', {
  providedIn: 'root',
  factory: () => ({
    name: 'THERANOX',
    email: 'wally@theranostixrobot.com',
    address: 'Toulouse, France',
    country: 'France',
  }),
});
