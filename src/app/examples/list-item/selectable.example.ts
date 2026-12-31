import { Component, signal } from '@angular/core';
import { ScBadgeComponent, ScIconComponent, ScListItemComponent } from 'seacotools';

@Component({
  selector: 'example-list-item-selectable',
  imports: [ScBadgeComponent, ScIconComponent, ScListItemComponent],
  template: `
    <div class="max-w-md">
      @for (port of ports; track port.code) {
        <sc-list-item
          [title]="port.name"
          [titleSuffix]="port.code"
          [subtitle]="port.calls + ' calls planned'"
          [selected]="selected() === port.code"
          (click)="selected.set(port.code)"
        >
          <sc-icon scListItemLeading name="map-pin" class="h-5 w-5" />
          @if (port.overdue) {
            <sc-badge scListItemStatus tone="warning">{{ port.overdue }} overdue</sc-badge>
          }
        </sc-list-item>
      }
    </div>
  `,
})
export class ListItemSelectableExample {
  protected readonly selected = signal('SGSIN');
  protected readonly ports = [
    { code: 'NLRTM', name: 'Rotterdam', calls: 3, overdue: 0 },
    { code: 'SGSIN', name: 'Singapore', calls: 5, overdue: 1 },
    { code: 'TRIZM', name: 'Izmir', calls: 1, overdue: 0 },
  ];
}
