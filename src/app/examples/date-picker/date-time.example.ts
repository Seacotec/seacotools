import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScFlatPickerComponent } from 'seacotools';

@Component({
  selector: 'example-date-picker-date-time',
  imports: [ReactiveFormsModule, ScFlatPickerComponent],
  template: `
    <div class="grid max-w-xl gap-5 sm:grid-cols-2">
      <sc-flatpicker label="ETA (your time)" [options]="{ enableTime: true }" [formControl]="local" />
      <sc-flatpicker label="ETA (UTC)" timezone="utc" [options]="{ enableTime: true }" [formControl]="utc" />
    </div>
    <p class="mt-3 text-sm text-sc-subtle">Both start from {{ start }}</p>
  `,
})
export class DatePickerDateTimeExample {
  protected readonly start = '2026-03-14T09:30:00.000Z';
  protected readonly local = new FormControl(this.start);
  protected readonly utc = new FormControl(this.start);
}
