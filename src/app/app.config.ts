import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { CatalogRepository } from '@core/catalog/catalog.repository';
import { StaticCatalogRepository } from '@core/catalog/static-catalog.repository';
import { QuoteRequestGateway } from '@core/quote/quote-request.gateway';
import { SimulatedQuoteRequestGateway } from '@core/quote/simulated-quote-request.gateway';
import { LocalStorageAdapter } from '@core/storage/local-storage.adapter';
import { StoragePort } from '@core/storage/storage.port';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions({ skipInitialTransition: true }),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    // Ports → adapters. Swap these bindings to plug in a real API / CMS / CRM.
    { provide: StoragePort, useClass: LocalStorageAdapter },
    { provide: CatalogRepository, useClass: StaticCatalogRepository },
    { provide: QuoteRequestGateway, useClass: SimulatedQuoteRequestGateway },
  ],
};
