import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogStore } from '@core/catalog/catalog.store';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { COMPANY_INFO } from '@data/company.config';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'tx-footer',
  standalone: true,
  imports: [RouterLink, LocalizePipe, IconComponent, BrandLogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly catalog = inject(CatalogStore);
  protected readonly t = inject(I18nService).t;
  protected readonly company = inject(COMPANY_INFO);
  protected readonly year = new Date().getFullYear();
}
