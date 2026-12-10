# THERANOX — Front-end

Bilingual (FR/EN) B2B website for THERANOX, a supplier and integrator of scientific, medical and
high-technology equipment. Angular 17 (standalone components, signals, new control flow).

```bash
npm start          # dev server on http://localhost:4200
npm run build      # production build → dist/theranox_frontend
```

## Architecture

```
src/app
├── core/            # framework-agnostic logic, no UI
│   ├── models/      # Division, Domain, ProductFamily, CatalogEntry, Quote…
│   ├── catalog/     # CatalogRepository (port) + static adapter, CatalogStore (signals), search, guards
│   ├── quote/       # QuoteBasketService (RFQ selection), QuoteRequestGateway (port) + simulated adapter
│   ├── i18n/        # I18nService (typed dictionary signal) + LocalizePipe
│   ├── storage/     # StoragePort + localStorage adapter
│   ├── seo/         # title & meta
│   └── ui-state/    # global overlay state (palette / drawer)
├── data/            # content only: catalog data, FR/EN dictionaries, company contact info
├── shared/          # reusable, presentational building blocks (ui/, catalog/, directives/, visual/)
├── layout/          # app chrome: header, mega menu, mobile drawer, ⌘K palette, footer
└── features/        # lazy-loaded pages: home, division, domain, catalog, quote, about, not-found
```

**Principles**

- **Dependency inversion** — the app depends on abstract ports (`CatalogRepository`,
  `QuoteRequestGateway`, `StoragePort`); concrete adapters are bound once in `app.config.ts`.
  Plugging in a real API/CMS/CRM means writing one class and changing one provider.
- **Single responsibility** — pages orchestrate, sections compose, UI components only render.
  E.g. `ParticleSimulation` (pure canvas logic) is separate from `ParticleFieldComponent` (browser lifecycle).
- **Type-safe i18n** — `en.ts` defines the dictionary shape; `fr.ts` must satisfy it at compile time.
  Technical product names keep English as the reference language, with the FR translation alongside.
- **Data-driven** — every figure on the site (domains, families, counts) is derived from `data/catalog`.

## Content to update before go-live

- `src/app/data/company.config.ts` — real e-mail, phone and address (placeholders today).
- `src/app/core/quote/simulated-quote-request.gateway.ts` — replace with an HTTP gateway posting to the back office.
- `src/app/data/catalog/*` — add or edit domains and product families.
