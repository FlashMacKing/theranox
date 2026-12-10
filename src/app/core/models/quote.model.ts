export interface QuoteLine {
  /** CatalogEntry id (`domain:product`). */
  readonly entryId: string;
  readonly quantity: number;
}

export type OrganizationType =
  | 'hospital'
  | 'medicalLab'
  | 'university'
  | 'research'
  | 'industry'
  | 'other';

export interface QuoteContact {
  readonly organizationType: OrganizationType;
  readonly company: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly country: string;
  readonly message: string;
}

export interface QuoteRequest {
  readonly contact: QuoteContact;
  readonly lines: readonly QuoteLine[];
  readonly lang: string;
}

export interface QuoteReceipt {
  readonly reference: string;
  readonly receivedAt: Date;
}
