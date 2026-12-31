import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScInputComponent } from 'seacotools';

@Component({
  selector: 'example-input-states',
  imports: [ReactiveFormsModule, ScInputComponent],
  template: `
    <div class="grid gap-5 sm:grid-cols-2">
      <sc-input
        label="Call sign"
        questionMark="Radio call sign from the ship's licence"
        placeholder="D5XY7"
        [formControl]="callSign"
      />
      <sc-input label="Flag state" [formControl]="flag" />
      <sc-input variant="floatingLabel" label="Owner" placeholder=" " [formControl]="owner" />
      <sc-input
        label="Email"
        inputType="email"
        [formControl]="email"
        [errors]="email.errors"
        [showAllErrors]="true"
      />
    </div>
  `,
})
export class InputStatesExample {
  protected readonly callSign = new FormControl('');
  protected readonly flag = new FormControl({ value: 'Liberia', disabled: true });
  protected readonly owner = new FormControl('');
  protected readonly email = new FormControl('agent@', Validators.email);
}
