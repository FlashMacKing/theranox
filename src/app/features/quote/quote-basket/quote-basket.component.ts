import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizePipe } from '@core/i18n/localize.pipe';
import { QuoteBasketService } from '@core/quote/quote-basket.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { QuantityStepperComponent } from '../quantity-stepper/quantity-stepper.component';

@Component({
  selector: 'tx-quote-basket',
  standalone: true,
  imports: [RouterLink, LocalizePipe, ButtonComponent, IconComponent, QuantityStepperComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quote-basket.component.html',
  styleUrl: './quote-basket.component.scss',
})
export class QuoteBasketComponent {
  protected readonly basket = inject(QuoteBasketService);
  protected readonly t = inject(I18nService).t;
}
