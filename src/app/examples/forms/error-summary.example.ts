import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScButtonComponent, ScInputComponent, ValidatorHelperService } from 'seacotools';

@Component({
  selector: 'example-forms-error-summary',
  imports: [ReactiveFormsModule, ScButtonComponent, ScInputComponent],
  template: `
    <form class="max-w-sm flex flex-col gap-4" [formGroup]="form">
      <sc-input label="Name" formControlName="name" [errors]="form.controls.name.errors" />
      <sc-input label="Email" formControlName="email" [errors]="form.controls.email.errors" />
      <sc-button size="sm" appearance="outline" (buttonClick)="check()">Check form</sc-button>
    </form>
    @if (messages().length) {
      <ul class="mt-4 list-inside list-disc text-sm text-sc-danger-fg">
        @for (message of messages(); track message) {
          <li>{{ message }}</li>
        }
      </ul>
    }
  `,
})
export class FormsErrorSummaryExample {
  private readonly helper = inject(ValidatorHelperService);
  protected readonly messages = signal<string[]>([]);
  protected readonly form = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('agent@', Validators.email),
  });

  protected check(): void {
    this.form.markAllAsTouched(); // getFormErrors skips fields that were never touched
    const fields = Object.keys(this.helper.getFormErrors(this.form));
    this.messages.set(
      fields.map((field) => `${field}: ${this.helper.getFieldErrorMessage(this.form, field)}`),
    );
  }
}
