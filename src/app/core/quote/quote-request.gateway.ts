import { Observable } from 'rxjs';
import { QuoteReceipt, QuoteRequest } from '@core/models/quote.model';

/** Outbound port for submitting a quote request (API, CRM, e-mail relay…). */
export abstract class QuoteRequestGateway {
  abstract submit(request: QuoteRequest): Observable<QuoteReceipt>;
}
