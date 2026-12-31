import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  ScBadgeComponent,
  ScButtonComponent,
  ScFlatPickerComponent,
  ScInputComponent,
  ScSelectComponent,
} from 'seacotools';

@Component({
  selector: 'example-forms-submit',
  imports: [
    ReactiveFormsModule,
    ScBadgeComponent,
    ScButtonComponent,
    ScFlatPickerComponent,
    ScInputComponent,
    ScSelectComponent,
  ],
  template: `
    <form class="grid max-w-2xl gap-4 sm:grid-cols-2" [formGroup]="form" (ngSubmit)="submit()">
      <sc-input
        label="Vessel name"
        formControlName="name"
        [required]="true"
        [errors]="form.controls.name.errors"
        [showAllErrors]="submitted()"
      />
      <sc-select
        label="Type"
        formControlName="type"
        [options]="types"
        [firstEmpty]="true"
        [required]="true"
        [errors]="form.controls.type.errors"
        [showAllErrors]="submitted()"
      />
      <sc-input
        label="Contact email"
        inputType="email"
        formControlName="email"
        [required]="true"
        [errors]="form.controls.email.errors"
        [showAllErrors]="submitted()"
      />
      <sc-flatpicker
        label="Delivery"
        formControlName="delivery"
        [required]="true"
        [errors]="form.controls.delivery.errors"
        [showAllErrors]="submitted()"
      />
      <div class="flex items-center gap-3 sm:col-span-2">
        <sc-button type="submit">Save vessel</sc-button>
        @if (saved()) {
          <sc-badge tone="success">Saved</sc-badge>
        }
      </div>
    </form>
  `,
})
export class FormsSubmitExample {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly types = ['Bulk carrier', 'Container ship', 'Tanker'];
  protected readonly submitted = signal(false);
  protected readonly saved = signal(false);
  protected readonly form = this.fb.group({
    name: ['', Validators.required],
    type: this.fb.control<string | null>(null, Validators.required),
    email: ['', [Validators.required, Validators.email]],
    delivery: this.fb.control<string | null>(null, Validators.required),
  });

  protected submit(): void {
    this.submitted.set(true);
    this.saved.set(this.form.valid);
  }
}
