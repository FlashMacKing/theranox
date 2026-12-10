import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { QuoteReceipt, QuoteRequest } from '@core/models/quote.model';
import { QuoteRequestGateway } from './quote-request.gateway';

const LATENCY_MS = 1100;

/**
 * Front-end only implementation used until the back-office endpoint exists.
 * Replace the provider in `app.config.ts` with an HTTP gateway to go live.
 */
@Injectable()
export class SimulatedQuoteRequestGateway extends QuoteRequestGateway {
  submit(_request: QuoteRequest): Observable<QuoteReceipt> {
    const reference = `TX-RFQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    return of({ reference, receivedAt: new Date() }).pipe(delay(LATENCY_MS));
  }
}
