import { Component, signal } from '@angular/core';
import { ScDropdownComponent } from 'seacotools';

@Component({
  selector: 'example-dropdown-actions',
  imports: [ScDropdownComponent],
  template: `
    <div class="flex items-center gap-4 pb-32">
      <sc-dropdown placeholder="Export as" [options]="formats" (selectionChange)="format.set($event)" />
      <span class="text-sm text-sc-subtle">{{
        format() ? 'Exporting ' + format() : 'Nothing exported yet'
      }}</span>
    </div>
  `,
})
export class DropdownActionsExample {
  protected readonly format = signal('');
  protected readonly formats = [
    { label: 'PDF report', value: 'report.pdf' },
    { label: 'Excel sheet', value: 'voyages.xlsx' },
    { label: 'CSV file', value: 'voyages.csv' },
  ];
}
