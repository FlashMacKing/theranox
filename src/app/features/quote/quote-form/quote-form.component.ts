import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { I18nService } from '@core/i18n/i18n.service';
import { OrganizationType, QuoteContact } from '@core/models/quote.model';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { FormFieldComponent } from '@shared/ui/form-field/form-field.component';
import { IconComponent } from '@shared/ui/icon/icon.component';

const ORGANIZATION_TYPES: readonly OrganizationType[] = [
  'hospital',
  'medicalLab',
  'university',
  'research',
  'industry',
  'other',
];

/** Contact form. Owns validation only; submission is delegated to the parent. */
@Component({
  selector: 'tx-quote-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormFieldComponent, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quote-form.component.html',
  styleUrl: './quote-form.component.scss',
})
export class QuoteFormComponent {
  readonly submitting = input(false);
  readonly requireMessage = input(false);
  readonly submitted = output<QuoteContact>();

  protected readonly t = inject(I18nService).t;
  protected readonly organizationTypes = ORGANIZATION_TYPES;

  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    organizationType: this.fb.control<OrganizationType>('medicalLab', Validators.required),
    company: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    country: ['France', Validators.required],
    message: ['', Validators.minLength(10)],
    consent: [false, Validators.requiredTrue],
  });

  protected submit(): void {
    const messageControl = this.form.controls.message;
    if (this.requireMessage()) messageControl.addValidators(Validators.required);
    else messageControl.removeValidators(Validators.required);
    messageControl.updateValueAndValidity();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { consent: _consent, ...contact } = this.form.getRawValue();
    this.submitted.emit(contact);
  }
}
