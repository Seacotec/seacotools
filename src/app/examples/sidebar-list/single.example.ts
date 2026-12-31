import { Component, computed, signal } from '@angular/core';
import { ScSidebarListComponent, ScSidebarListItem } from 'seacotools';

@Component({
  selector: 'example-sidebar-list-single',
  imports: [ScSidebarListComponent],
  template: `
    <div
      class="grid gap-4 xl:h-96"
      [class]="collapsed ? 'xl:grid-cols-[3.5rem_1fr]' : 'xl:grid-cols-[16rem_1fr]'"
    >
      <sc-sidebar-list
        title="Vessels"
        toggleLabel="Vessel"
        searchPlaceholder="Name or IMO"
        [collapsible]="true"
        [(collapsed)]="collapsed"
        [toggleText]="current()?.title ?? ''"
        [items]="vessels"
        [selectedId]="selected()"
        (selectedChange)="selected.set($event)"
      />
      <div class="sc-card p-4">
        <p class="sc-label">Selected</p>
        <p class="sc-title mt-1">{{ current()?.title }}</p>
        <p class="text-sm text-sc-subtle">{{ current()?.subtitle }}</p>
      </div>
    </div>
  `,
})
export class SidebarListSingleExample {
  protected collapsed = false;
  protected readonly selected = signal<string | number>(1);
  protected readonly vessels: ScSidebarListItem[] = [
    {
      id: 1,
      title: 'MV Baltic Star',
      shortTitle: 'BST',
      subtitle: 'IMO 9234567',
      tag: '<5k GT',
      tagTooltip: 'Below 5,000 GT',
    },
    { id: 2, title: 'MV Nordic Wave', shortTitle: 'NWA', subtitle: 'IMO 9345678' },
    { id: 3, title: 'MV Pacific Dawn', shortTitle: 'PDA', subtitle: 'IMO 9456789' },
    { id: 4, title: 'MV Old Harbour', subtitle: 'Sold in 2024', dimmed: true },
  ];
  protected readonly current = computed(() => this.vessels.find((vessel) => vessel.id === this.selected()));
}
