import { ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { I18nService } from '@core/i18n/i18n.service';
import { QuoteContact, QuoteReceipt } from '@core/models/quote.model';
import { QuoteBasketService } from '@core/quote/quote-basket.service';
import { QuoteRequestGateway } from '@core/quote/quote-request.gateway';
import { SeoService } from '@core/seo/seo.service';
import { COMPANY_INFO } from '@data/company.config';
import { Crumb } from '@shared/ui/breadcrumb/breadcrumb.component';
import { IconComponent } from '@shared/ui/icon/icon.component';
import { PageHeroComponent } from '@shared/ui/page-hero/page-hero.component';
import { QuoteBasketComponent } from './quote-basket/quote-basket.component';
import { QuoteFormComponent } from './quote-form/quote-form.component';
import { QuoteSuccessComponent } from './quote-success/quote-success.component';

/** Orchestrates the RFQ flow: basket → contact form → gateway → receipt. */
@Component({
  selector: 'tx-quote-page',
  standalone: true,
  imports: [PageHeroComponent, QuoteBasketComponent, QuoteFormComponent, QuoteSuccessComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quote-page.component.html',
  styleUrl: './quote-page.component.scss',
})
export class QuotePageComponent {
  private readonly basket = inject(QuoteBasketService);
  private readonly gateway = inject(QuoteRequestGateway);
  private readonly i18n = inject(I18nService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly t = this.i18n.t;
  protected readonly company = inject(COMPANY_INFO);
  protected readonly submitting = signal(false);
  protected readonly receipt = signal<QuoteReceipt | null>(null);
  /** Without a selection, the free-text message becomes the request itself. */
  protected readonly requireMessage = computed(() => this.basket.isEmpty());

  protected readonly crumbs = computed<readonly Crumb[]>(() => [
    { label: this.t().nav.home, link: '/' },
    { label: this.t().nav.quote },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.update(this.t().seo.quote, this.t().quote.lead));
  }

  protected send(contact: QuoteContact): void {
    this.submitting.set(true);
    this.gateway
      .submit({ contact, lines: this.basket.lines(), lang: this.i18n.lang() })
      .pipe(
        finalize(() => this.submitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((receipt) => {
        this.receipt.set(receipt);
        this.basket.clear();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
  }

  protected restart(): void {
    this.receipt.set(null);
  }
}
