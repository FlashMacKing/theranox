import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { Accent, Domain } from '@core/models/catalog.model';
import { RevealDirective } from '@shared/directives/reveal.directive';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { SectionHeadingComponent } from '@shared/ui/section-heading/section-heading.component';
import { DomainPreviewComponent } from './domain-preview.component';

/**
 * Master/detail explorer: hovering or focusing a domain in the index
 * swaps the live "spec sheet" preview on the right.
 */
@Component({
  selector: 'tx-domain-explorer',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent, SectionHeadingComponent, DomainPreviewComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './domain-explorer.component.html',
  styleUrl: './domain-explorer.component.scss',
})
export class DomainExplorerComponent {
  protected readonly catalog = inject(CatalogStore);
  protected readonly t = inject(I18nService).t;

  private readonly activeSlug = signal<string | null>(null);

  protected readonly active = computed<Domain | undefined>(() => {
    const slug = this.activeSlug();
    return (slug && this.catalog.domain(slug)) || this.catalog.domains()[0];
  });

  protected readonly activeAccent = computed<Accent>(() => this.accentOf(this.active()));

  protected activate(domain: Domain): void {
    this.activeSlug.set(domain.slug);
  }

  protected accentOf(domain: Domain | undefined): Accent {
    return (domain && this.catalog.division(domain.divisionId)?.accent) || 'tech';
  }
}
