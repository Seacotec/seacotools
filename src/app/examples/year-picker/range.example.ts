import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScFlatPickerComponent, ScYearPickerComponent } from 'seacotools';

@Component({
  selector: 'example-year-picker-range',
  imports: [ReactiveFormsModule, ScFlatPickerComponent, ScYearPickerComponent],
  template: `
    <div class="max-w-xs">
      <sc-year-picker
        rangeLabel="Reporting period"
        [year]="year()"
        [minYear]="2020"
        (yearChange)="setYear($event)"
      >
        <sc-flatpicker scYearPickerRange [formControl]="from" />
        <sc-flatpicker scYearPickerRange [formControl]="to" />
      </sc-year-picker>
    </div>
  `,
})
export class YearPickerRangeExample {
  protected readonly year = signal(2025);
  protected readonly from = new FormControl('2025-01-01');
  protected readonly to = new FormControl('2025-12-31');

  protected setYear(year: number): void {
    this.year.set(year);
    this.from.setValue(`${year}-01-01`);
    this.to.setValue(`${year}-12-31`);
  }
}
