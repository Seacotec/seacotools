import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  ScFlatPickerComponent,
  ScInputComponent,
  ScMultiSelectComponent,
  ScSearchInputComponent,
  ScSearchableSelectComponent,
  ScSegmentOption,
  ScSegmentedComponent,
  ScSelectComponent,
  ScTextareaComponent,
  ScTimePickerComponent,
  ScYearPickerComponent,
} from 'seacotools';

@Component({
  selector: 'example-forms-all-fields',
  imports: [
    ReactiveFormsModule,
    ScFlatPickerComponent,
    ScInputComponent,
    ScMultiSelectComponent,
    ScSearchInputComponent,
    ScSearchableSelectComponent,
    ScSegmentedComponent,
    ScSelectComponent,
    ScTextareaComponent,
    ScTimePickerComponent,
    ScYearPickerComponent,
  ],
  template: `
    <sc-segmented appearance="track" [options]="states" [value]="state()" (valueChange)="show($event)" />
    <form class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" [formGroup]="form">
      <sc-input label="Input" formControlName="input" [errors]="errors()" [showAllErrors]="true" />
      <sc-select
        label="Select"
        formControlName="select"
        [options]="ports"
        [errors]="errors()"
        [showAllErrors]="true"
      />
      <sc-searchable-select
        label="Searchable select"
        formControlName="searchable"
        [options]="ports"
        [errors]="errors()"
        [showAllErrors]="!!errors()"
      />
      <sc-multi-select
        label="Multi select"
        formControlName="multi"
        [options]="ports"
        [errors]="errors()"
        [showAllErrors]="!!errors()"
      />
      <sc-flatpicker label="Date picker" formControlName="date" [errors]="errors()" [showAllErrors]="true" />
      <sc-time-picker label="Time picker" formControlName="time" [errors]="errors()" [submitted]="true" />
      <sc-textarea
        label="Textarea"
        formControlName="textarea"
        [rows]="1"
        [errors]="errors()"
        [showAllErrors]="true"
      />
      <div>
        <p class="mb-1 text-sm font-medium">Search input</p>
        <sc-search-input formControlName="search" />
      </div>
      <div>
        <p class="mb-1 text-sm font-medium">Year picker</p>
        <sc-year-picker [year]="year()" [maxYear]="2026" (yearChange)="year.set($event)" />
      </div>
    </form>
  `,
})
export class FormsAllFieldsExample {
  protected readonly ports = ['Rotterdam', 'Hamburg', 'Izmir'];
  protected readonly year = signal(2026);
  protected readonly state = signal('normal');
  protected readonly errors = signal<{ required: true } | null>(null);
  protected readonly states: ScSegmentOption<string>[] = [
    { value: 'normal', label: 'Normal' },
    { value: 'error', label: 'With error' },
    { value: 'disabled', label: 'Disabled' },
  ];
  protected readonly form = new FormGroup({
    input: new FormControl('Rotterdam'),
    select: new FormControl('Rotterdam'),
    searchable: new FormControl('Rotterdam'),
    multi: new FormControl(['Izmir']),
    date: new FormControl('2026-03-14'),
    time: new FormControl('09:30'),
    textarea: new FormControl('Rotterdam'),
    search: new FormControl('Rotterdam'),
  });

  protected show(state: string): void {
    this.state.set(state);
    this.errors.set(state === 'error' ? { required: true } : null);
    if (state === 'disabled') this.form.disable();
    else this.form.enable();
  }
}
