import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

export interface ScSidebarListItem {
  id: string | number;
  title: string;
  shortTitle?: string; // shown in the collapsed rail, defaults to the first three letters
  subtitle?: string;
  tag?: string; // small uppercase tag at the end of the row, e.g. "<5k GT"
  tagTooltip?: string;
  dimmed?: boolean; // shown faded and in italics until hovered or selected, e.g. an inactive vessel
  tooltip?: string; // native tooltip of the row
  searchText?: string; // extra text the search also matches, e.g. a client number
}

@Component({
  selector: 'sc-sidebar-list',
  imports: [ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-sidebar-list.component.html',
})
export class ScSidebarListComponent {
  @Input() title = 'List'; // heading above the search
  @Input() items: ScSidebarListItem[] = [];
  @Input() selectedId: string | number | null = null;
  @Input() multiple = false; // several items can be selected, see selectedIds
  @Input() selectedIds: (string | number)[] = [];
  @Input() itemsLabel = 'items'; // plural name under the count in the rail when several are selected, e.g. "ships"
  @Input() searchPlaceholder = 'Search';
  @Input() emptyText = 'No results.';
  @Input() toggleLabel = ''; // caption in the toggle bar on narrow screens, e.g. "Vessel"
  @Input() toggleText = ''; // text next to it, e.g. the selected name
  @Input() cssClass = '';
  @Input() collapsible = false; // adds a button that folds the list into a narrow rail on wide screens
  @Input() collapsed = false; // rail state on wide screens, two-way: [(collapsed)]
  @Output() collapsedChange = new EventEmitter<boolean>();
  @Output() selectedChange = new EventEmitter<string | number>();
  @Output() selectedIdsChange = new EventEmitter<(string | number)[]>();
  @Output() searchChange = new EventEmitter<string>();

  searchTerm = '';
  narrowOpen = false; // below xl the list is folded away behind the toggle bar

  baseClasses = 'flex h-auto w-full flex-col rounded-sc-panel border border-sc-border bg-sc-card shadow-sc-card transition-[width] duration-200 motion-reduce:transition-none xl:h-full';

  itemClasses = {
    selected: 'bg-sc-list-selected-bg text-sc-list-selected-fg shadow-sm',
    selectedSoft: 'bg-sc-primary-soft text-sc-primary-soft-fg', // used when several items can be selected
    idle: 'text-sc-neutral-fg hover:bg-sc-muted',
  };
  subtitleClasses = { selected: 'text-sc-list-selected-muted', selectedSoft: 'text-sc-subtle', idle: 'text-sc-subtle' };
  tagClasses = { selected: 'bg-white/20 text-sc-list-selected-fg', selectedSoft: 'bg-sc-primary-ring text-sc-primary-soft-fg', idle: 'bg-sc-muted text-sc-subtle' };

  get visibleItems(): ScSidebarListItem[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      return this.items;
    }
    return this.items.filter((item) => `${item.title} ${item.subtitle ?? ''} ${item.searchText ?? ''}`.toLowerCase().includes(term));
  }

  get isRail(): boolean {
    return this.collapsible && this.collapsed;
  }

  get selectedIndex(): number {
    return this.items.findIndex((item) => item.id === this.selectedId);
  }

  get selectedItem(): ScSidebarListItem | undefined {
    return this.items[this.selectedIndex];
  }

  get railLabel(): string {
    const item = this.selectedItem;
    return item ? (item.shortTitle || item.title.slice(0, 3)).toUpperCase() : '';
  }

  toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }

  step(direction: -1 | 1): void {
    const next = this.items[this.selectedIndex + direction];
    if (next) {
      this.select(next);
    }
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.searchChange.emit(this.searchTerm);
  }

  isSelected(item: ScSidebarListItem): boolean {
    return this.multiple ? this.selectedIds.includes(item.id) : item.id === this.selectedId;
  }

  /** Which colour set a row uses: solid for a single selection, soft when several can be selected. */
  stateOf(item: ScSidebarListItem): 'selected' | 'selectedSoft' | 'idle' {
    if (!this.isSelected(item)) {
      return 'idle';
    }
    return this.multiple ? 'selectedSoft' : 'selected';
  }

  select(item: ScSidebarListItem): void {
    if (!this.multiple) {
      this.selectedChange.emit(item.id);
      return;
    }
    this.setSelectedIds(this.isSelected(item) ? this.selectedIds.filter((id) => id !== item.id) : [...this.selectedIds, item.id]);
  }

  selectAll(): void {
    this.setSelectedIds(this.visibleItems.map((item) => item.id));
  }

  clearSelection(): void {
    this.setSelectedIds([]);
  }

  private setSelectedIds(ids: (string | number)[]): void {
    this.selectedIds = ids;
    this.selectedIdsChange.emit(ids);
  }
}
