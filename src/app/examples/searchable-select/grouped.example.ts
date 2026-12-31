import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScSearchableSelectComponent } from 'seacotools';

@Component({
  selector: 'example-searchable-select-grouped',
  imports: [ReactiveFormsModule, ScSearchableSelectComponent],
  template: `
    <div class="max-w-sm">
      <sc-searchable-select
        label="Port"
        displayKey="name"
        groupBy="region"
        [options]="ports"
        [formControl]="port"
      />
    </div>
  `,
})
export class SearchableSelectGroupedExample {
  protected readonly ports = [
    { name: 'Rotterdam', region: 'North Sea' },
    { name: 'Hamburg', region: 'North Sea' },
    { name: 'Izmir', region: 'Mediterranean' },
    { name: 'Piraeus', region: 'Mediterranean' },
    { name: 'Singapore', region: 'Asia' },
  ];
  protected readonly port = new FormControl(null);
}
