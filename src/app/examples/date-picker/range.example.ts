import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScFlatPickerComponent } from 'seacotools';

@Component({
  selector: 'example-date-picker-range',
  imports: [ReactiveFormsModule, ScFlatPickerComponent],
  template: `
    <div class="grid max-w-xl gap-5 sm:grid-cols-2">
      <sc-flatpicker label="Charter from" [maxDate]="to.value ?? ''" [formControl]="from" />
      <sc-flatpicker label="Charter to" [minDate]="from.value ?? ''" [formControl]="to" />
    </div>
  `,
})
export class DatePickerRangeExample {
  protected readonly from = new FormControl<string | null>('2026-04-01');
  protected readonly to = new FormControl<string | null>('2026-04-20');
}
