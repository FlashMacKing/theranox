import { Observable } from 'rxjs';
import { Division, Domain } from '@core/models/catalog.model';

/**
 * Read port for catalog data. The application depends on this abstraction;
 * a static implementation ships today and an HTTP/CMS one can replace it later.
 */
export abstract class CatalogRepository {
  abstract divisions(): Observable<readonly Division[]>;
  abstract domains(): Observable<readonly Domain[]>;
}
