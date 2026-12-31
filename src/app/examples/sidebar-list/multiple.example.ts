import { Component, signal } from '@angular/core';
import { ScSidebarListComponent, ScSidebarListItem, ScYearPickerComponent } from 'seacotools';

@Component({
  selector: 'example-sidebar-list-multiple',
  imports: [ScSidebarListComponent, ScYearPickerComponent],
  template: `
    <div class="grid gap-4 xl:h-96 xl:grid-cols-[16rem_1fr]">
      <sc-sidebar-list
        title="Compare"
        itemsLabel="ships"
        [multiple]="true"
        [items]="vessels"
        [selectedIds]="selected()"
        (selectedIdsChange)="selected.set($event)"
      >
        <sc-year-picker scSidebarListFooter [year]="year()" (yearChange)="year.set($event)" />
      </sc-sidebar-list>
      <p class="text-sm text-sc-subtle">Comparing {{ selected().length }} vessels in {{ year() }}</p>
    </div>
  `,
})
export class SidebarListMultipleExample {
  protected readonly year = signal(2025);
  protected readonly selected = signal<(string | number)[]>([1, 3]);
  protected readonly vessels: ScSidebarListItem[] = [
    { id: 1, title: 'MV Baltic Star' },
    { id: 2, title: 'MV Nordic Wave' },
    { id: 3, title: 'MV Pacific Dawn' },
  ];
}
