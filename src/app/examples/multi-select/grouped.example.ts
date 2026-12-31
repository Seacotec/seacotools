import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScMultiSelectComponent } from 'seacotools';

@Component({
  selector: 'example-multi-select-grouped',
  imports: [ReactiveFormsModule, ScMultiSelectComponent],
  template: `
    <div class="max-w-md">
      <sc-multi-select
        label="Vessels"
        displayKey="name"
        groupBy="fleet"
        customHeight="lg"
        [searchable]="true"
        [options]="vessels"
        [formControl]="selected"
      />
    </div>
  `,
})
export class MultiSelectGroupedExample {
  protected readonly vessels = [
    { name: 'MV Baltic Star', fleet: 'Short sea' },
    { name: 'MV Nordic Wave', fleet: 'Short sea' },
    { name: 'MV Pacific Dawn', fleet: 'Deep sea' },
    { name: 'MV Atlantic Crest', fleet: 'Deep sea' },
  ];
  protected readonly selected = new FormControl([this.vessels[0]]);
}
