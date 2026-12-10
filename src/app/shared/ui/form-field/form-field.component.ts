import { Component, inject, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { I18nService } from '@core/i18n/i18n.service';

/**
 * Label + projected native control + localized error message.
 * Keeps forms free of repetitive error markup.
 *
 * Uses default change detection on purpose: control state (touched/dirty/errors)
 * is not observable as signals in Angular 17, and this component is checked
 * whenever its host form reacts to user input.
 */
@Component({
  selector: 'tx-form-field',
  standalone: true,
  host: { '[class.has-error]': 'error' },
  template: `
    <label class="field">
      <span class="field__label">{{ label() }}@if (required()) {<span class="field__req" aria-hidden="true"> *</span>}</span>
      <ng-content />
    </label>
    @if (error; as message) { <span class="field__error" role="alert">{{ message }}</span> }
  `,
  styles: `
    :host { display: grid; gap: var(--space-2); }
    .field { display: grid; gap: var(--space-2); }
    .field__label { font-size: var(--fs-xs); font-weight: 600; letter-spacing: .04em; color: var(--text); }
    .field__req { color: var(--accent); }
    .field__error { font-size: var(--fs-xs); color: var(--danger); }
    :host ::ng-deep input, :host ::ng-deep select, :host ::ng-deep textarea {
      width: 100%; padding: 12px 14px; border: 1px solid var(--line-strong); border-radius: var(--radius-sm);
      background: var(--ink-950); color: var(--text-hi); outline: none;
      transition: border-color var(--dur), box-shadow var(--dur);
    }
    :host ::ng-deep input:focus, :host ::ng-deep select:focus, :host ::ng-deep textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 4px rgba(var(--accent-rgb), .12); }
    :host ::ng-deep textarea { min-height: 140px; resize: vertical; }
    :host ::ng-deep select option { background: #fff; }
    :host(.has-error) ::ng-deep input, :host(.has-error) ::ng-deep select, :host(.has-error) ::ng-deep textarea { border-color: var(--danger); }
  `,
})
export class FormFieldComponent {
  readonly label = input.required<string>();
  readonly control = input.required<AbstractControl>();
  readonly required = input(false);

  private readonly t = inject(I18nService).t;

  protected get error(): string | null {
    const control = this.control();
    if (!control.invalid || !control.touched) return null;
    const messages = this.t().quote.form;
    if (control.hasError('required') || control.hasError('requiredTrue')) return messages.required;
    if (control.hasError('email')) return messages.invalidEmail;
    if (control.hasError('minlength')) return messages.minLength;
    return null;
  }
}
