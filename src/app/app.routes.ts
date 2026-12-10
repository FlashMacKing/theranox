import { Routes } from '@angular/router';
import { divisionExistsGuard, domainExistsGuard, productSheetExistsGuard } from '@core/catalog/catalog.guards';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@features/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'divisions/:divisionId',
    canActivate: [divisionExistsGuard],
    loadComponent: () =>
      import('@features/division/division-page.component').then((m) => m.DivisionPageComponent),
  },
  {
    path: 'solutions/:domainSlug',
    canActivate: [domainExistsGuard],
    loadComponent: () => import('@features/domain/domain-page.component').then((m) => m.DomainPageComponent),
  },
  {
    path: 'solutions/:domainSlug/:productSlug',
    canActivate: [productSheetExistsGuard],
    loadComponent: () =>
      import('@features/product/product-page.component').then((m) => m.ProductPageComponent),
  },
  {
    path: 'catalog',
    loadComponent: () => import('@features/catalog/catalog-page.component').then((m) => m.CatalogPageComponent),
  },
  {
    path: 'quote',
    loadComponent: () => import('@features/quote/quote-page.component').then((m) => m.QuotePageComponent),
  },
  {
    path: 'about',
    loadComponent: () => import('@features/about/about-page.component').then((m) => m.AboutPageComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('@features/not-found/not-found-page.component').then((m) => m.NotFoundPageComponent),
  },
];
