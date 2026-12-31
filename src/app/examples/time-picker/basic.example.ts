import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScTimePickerComponent } from 'seacotools';

@Component({
  selector: 'example-time-picker-basic',
  imports: [ReactiveFormsModule, ScTimePickerComponent],
  template: `
    <div class="max-w-xs">
      <sc-time-picker label="Pilot on board" min="06:00" max="22:00" [formControl]="time" />
      <p class="mt-3 text-sm text-sc-subtle">Value: {{ time.value }}</p>
    </div>
  `,
})
export class TimePickerBasicExample {
  protected readonly time = new FormControl('09:30');
}
