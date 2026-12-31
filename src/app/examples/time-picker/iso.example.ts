import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScTimePickerComponent } from 'seacotools';

@Component({
  selector: 'example-time-picker-iso',
  imports: [ReactiveFormsModule, ScTimePickerComponent],
  template: `
    <div class="max-w-xs">
      <sc-time-picker label="Departure (UTC)" [formControl]="departure" />
      <p class="mt-3 text-sm text-sc-subtle">Value: {{ departure.value }}</p>
    </div>
  `,
})
export class TimePickerIsoExample {
  protected readonly departure = new FormControl('2026-03-14T18:45:00.000Z');
}
