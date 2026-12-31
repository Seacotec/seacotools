import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'example-table-sorting',
  imports: [DecimalPipe],
  template: `
    <div class="sc-table-wrap">
      <table class="sc-table">
        <thead>
          <tr>
            @for (column of columns; track column.key) {
              <th
                class="sortable"
                [class.num]="column.key !== 'name'"
                [attr.aria-sort]="sortKey() === column.key ? direction() : null"
                (click)="sort(column.key)"
              >
                {{ column.label }}
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of sorted(); track row.name) {
            <tr>
              <td class="strong">{{ row.name }}</td>
              <td class="num">{{ row.built }}</td>
              <td class="num">{{ row.gt | number }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableSortingExample {
  private readonly rows = [
    { name: 'MV Baltic Star', built: 2009, gt: 4980 },
    { name: 'MV Nordic Wave', built: 2016, gt: 12400 },
    { name: 'MV Pacific Dawn', built: 2012, gt: 43200 },
  ];
  protected readonly columns = [
    { key: 'name', label: 'Vessel' },
    { key: 'built', label: 'Built' },
    { key: 'gt', label: 'GT' },
  ] as const;
  protected readonly sortKey = signal<'name' | 'built' | 'gt'>('name');
  protected readonly direction = signal<'ascending' | 'descending'>('ascending');
  protected readonly sorted = computed(() => {
    const key = this.sortKey();
    const factor = this.direction() === 'ascending' ? 1 : -1;
    return [...this.rows].sort((a, b) => (a[key] < b[key] ? -factor : factor));
  });

  protected sort(key: 'name' | 'built' | 'gt'): void {
    this.direction.set(
      this.sortKey() === key && this.direction() === 'ascending' ? 'descending' : 'ascending',
    );
    this.sortKey.set(key);
  }
}
