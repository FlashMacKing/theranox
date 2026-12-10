import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Division, Domain } from '@core/models/catalog.model';
import { DIVISIONS, DOMAINS } from '@data/catalog';
import { CatalogRepository } from './catalog.repository';

@Injectable()
export class StaticCatalogRepository extends CatalogRepository {
  divisions(): Observable<readonly Division[]> {
    return of(DIVISIONS);
  }

  domains(): Observable<readonly Domain[]> {
    return of(DOMAINS);
  }
}
