import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ScBadgeComponent } from 'seacotools';

@Component({
  selector: 'example-table-basic',
  imports: [DecimalPipe, ScBadgeComponent],
  template: `
    <div class="sc-table-wrap max-h-80">
      <table class="sc-table sc-table--clickable">
        <thead>
          <tr>
            <th>Vessel</th>
            <th>Flag</th>
            <th class="num">GT</th>
            <th class="center">Status</th>
          </tr>
        </thead>
        <tbody>
          @for (vessel of vessels; track vessel.name) {
            <tr
              [class.is-selected]="selected() === vessel.name"
              [class.has-error]="vessel.status === 'expired'"
              (click)="selected.set(vessel.name)"
            >
              <td class="strong">{{ vessel.name }}</td>
              <td class="muted">{{ vessel.flag }}</td>
              <td class="num">{{ vessel.gt | number }}</td>
              <td class="center">
                <sc-badge [tone]="vessel.status === 'expired' ? 'danger' : 'success'">{{
                  vessel.status
                }}</sc-badge>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableBasicExample {
  protected readonly selected = signal('MV Nordic Wave');
  protected readonly vessels = [
    { name: 'MV Baltic Star', flag: 'Cyprus', gt: 4980, status: 'valid' },
    { name: 'MV Nordic Wave', flag: 'Malta', gt: 12400, status: 'valid' },
    { name: 'MV Pacific Dawn', flag: 'Liberia', gt: 43200, status: 'expired' },
    { name: 'MV Atlantic Crest', flag: 'Liberia', gt: 38750, status: 'valid' },
  ];
}
