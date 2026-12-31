import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScInputComponent } from 'seacotools';

@Component({
  selector: 'example-input-form-control',
  imports: [ReactiveFormsModule, ScInputComponent],
  template: `
    <div class="max-w-sm">
      <sc-input
        label="IMO number"
        placeholder="7 digits"
        [required]="true"
        [formControl]="imo"
        [errors]="imo.errors"
      />
      <p class="mt-3 text-sm text-sc-subtle">
        Value: {{ imo.value || 'empty' }}, {{ imo.valid ? 'valid' : 'not valid yet' }}
      </p>
    </div>
  `,
})
export class InputFormControlExample {
  protected readonly imo = new FormControl('', [
    Validators.required,
    Validators.minLength(7),
    Validators.maxLength(7),
  ]);
}
