import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CustomValidators, ScInputComponent } from 'seacotools';

@Component({
  selector: 'example-forms-validators',
  imports: [ReactiveFormsModule, ScInputComponent],
  template: `
    <form class="grid max-w-2xl gap-4 sm:grid-cols-3" [formGroup]="form">
      <sc-input
        label="Draught (m)"
        formControlName="draught"
        [errors]="form.controls.draught.errors"
        [showAllErrors]="true"
      />
      <sc-input
        label="Password"
        inputType="password"
        formControlName="password"
        [errors]="form.controls.password.errors"
        [showAllErrors]="true"
      />
      <sc-input
        label="Repeat password"
        inputType="password"
        formControlName="confirmPassword"
        [errors]="form.controls.confirmPassword.errors"
        [showAllErrors]="true"
      />
    </form>
  `,
})
export class FormsValidatorsExample {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group(
    {
      draught: ['7.125', CustomValidators.numeric(2)],
      password: ['harbour', CustomValidators.password({ minLength: 10, requireSpecialChar: true })],
      confirmPassword: ['harbor'],
    },
    { validators: CustomValidators.passwordMatch() },
  );
}
