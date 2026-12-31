import { Component } from '@angular/core';
import { ScTableComponent, TableColumn } from 'seacotools';

@Component({
  selector: 'example-sc-table-basic',
  imports: [ScTableComponent],
  template: `
    <sc-table [columns]="columns" [data]="rows" [pageSize]="3" [config]="{ highlightRows: true }" />
  `,
})
export class ScTableBasicExample {
  protected readonly columns: TableColumn[] = [
    { label: 'Port', field: 'name', sortable: true, sortType: 'text' },
    { label: 'Country', field: 'country' },
    {
      label: 'Calls',
      field: 'calls',
      sortable: true,
      sortType: 'number',
      headerTooltip: 'Calls in the last 12 months',
    },
  ];
  protected readonly rows = [
    { name: 'Rotterdam', country: 'Netherlands', calls: 14 },
    { name: 'Hamburg', country: 'Germany', calls: 9 },
    { name: 'Izmir', country: 'Türkiye', calls: 21 },
    { name: 'Singapore', country: 'Singapore', calls: 6 },
    { name: 'Houston', country: 'United States', calls: 4 },
  ];
}
