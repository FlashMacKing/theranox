import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DivisionId } from '@core/models/catalog.model';
import { CatalogStore } from './catalog.store';

/** Redirects unknown division ids to the 404 page. */
export const divisionExistsGuard: CanActivateFn = (route) => {
  const id = route.paramMap.get('divisionId') as DivisionId | null;
  return (id && inject(CatalogStore).division(id)) ? true : inject(Router).parseUrl('/404');
};

/** Redirects to the 404 page unless the product exists and has a product sheet. */
export const productSheetExistsGuard: CanActivateFn = (route) => {
  const domain = route.paramMap.get('domainSlug');
  const productSlug = route.paramMap.get('productSlug');
  const found = domain && productSlug && inject(CatalogStore).productSheet(domain, productSlug);
  return found ? true : inject(Router).parseUrl('/404');
};

/** Redirects unknown domain slugs to the 404 page. */
export const domainExistsGuard: CanActivateFn = (route) => {
  const slug = route.paramMap.get('domainSlug');
  return (slug && inject(CatalogStore).domain(slug)) ? true : inject(Router).parseUrl('/404');
};
