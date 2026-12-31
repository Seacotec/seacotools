import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScFlatPickerComponent } from 'seacotools';

@Component({
  selector: 'example-date-picker-date',
  imports: [ReactiveFormsModule, ScFlatPickerComponent],
  template: `
    <div class="max-w-xs">
      <sc-flatpicker
        label="Delivery date"
        placeholder="Select a date"
        [required]="true"
        [formControl]="date"
        [errors]="date.errors"
      />
      <p class="mt-3 text-sm text-sc-subtle">Value: {{ date.value ?? 'null' }}</p>
    </div>
  `,
})
export class DatePickerDateExample {
  protected readonly date = new FormControl<string | null>('2026-03-14', Validators.required);
}
