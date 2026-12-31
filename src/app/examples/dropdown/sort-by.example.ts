import { Component } from '@angular/core';
import { ScDropdownComponent } from 'seacotools';

@Component({
  selector: 'example-dropdown-sort-by',
  imports: [ScDropdownComponent],
  template: `
    <div class="flex items-center gap-1 pb-32 text-sm text-sc-subtle">
      Sort by
      <sc-dropdown
        type="text"
        placeholder="Name"
        buttonClasses="font-semibold dark:text-gray-200"
        optionsWidthClass="w-36"
        [changePlaceholderOnSelect]="true"
        [options]="fields"
      />
    </div>
  `,
})
export class DropdownSortByExample {
  protected readonly fields = [
    { label: 'Name', value: 'name' },
    { label: 'Year built', value: 'built' },
    { label: 'Gross tonnage', value: 'gt' },
  ];
}
