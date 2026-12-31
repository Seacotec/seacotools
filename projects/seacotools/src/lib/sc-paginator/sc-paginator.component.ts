import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

export interface ScPageChange {
  take: number;
  skip: number;
}

type ScPageItem = number | 'start-ellipsis' | 'end-ellipsis';

const DEFAULT_LIMIT = 10;

@Component({
  selector: 'sc-paginator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The layout follows the width of the paginator itself, so it also fits into narrow panels.
  host: { class: '@container block w-full min-w-56' },
  imports: [DecimalPipe, ScIconComponent],
  templateUrl: './sc-paginator.component.html',
})
export class ScPaginatorComponent implements OnChanges {
  @Input() total = 0;
  @Input() limit = DEFAULT_LIMIT; // rows per page
  @Input() currentPage = 1;
  @Input() pageSizeOptions: number[] = []; // shows a rows-per-page select when not empty
  @Input() siblings = 1; // page numbers shown on each side of the current page
  @Input() ariaLabel = 'Pagination';
  @Output() changePage = new EventEmitter<ScPageChange>(); // skip and take for a request, also emitted when the rows per page change
  @Output() currentPageChange = new EventEmitter<number>(); // two-way: [(currentPage)]
  @Output() limitChange = new EventEmitter<number>(); // two-way: [(limit)]

  protected size = DEFAULT_LIMIT;
  /** Page asked for by the parent or the user. Kept while total is too small for it, e.g. 0 during a reload. */
  private requestedPage = 1;

  protected readonly navButtonClasses =
    'inline-flex size-9 cursor-pointer items-center justify-center rounded-sc-control border border-sc-border bg-sc-card text-sc-text transition-colors hover:border-sc-primary-ring hover:bg-sc-primary-soft hover:text-sc-primary-soft-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-primary/40 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:text-sc-subtle disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-sc-subtle';
  protected readonly pageButtonClasses =
    'inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-sc-control px-2 text-sm font-semibold tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-primary/40';
  protected readonly pageIdleClasses = 'text-sc-text hover:bg-sc-primary-soft hover:text-sc-primary-soft-fg';
  protected readonly pageActiveClasses = 'bg-sc-primary/15 font-bold text-sc-primary-soft-fg ring-1 ring-inset ring-sc-primary/60 dark:bg-sc-primary/25 dark:ring-sc-primary';

  // Only take over what the parent changed: a new total must not undo the page or size chosen by the user.
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['limit']) this.size = this.toPositive(this.limit, DEFAULT_LIMIT);
    if (changes['currentPage']) this.requestedPage = this.toPositive(this.currentPage, 1);
  }

  protected get page(): number {
    return Math.min(this.requestedPage, this.totalPages);
  }

  protected get totalPages(): number {
    return this.total > 0 ? Math.ceil(this.total / this.size) : 1;
  }

  protected get rangeStart(): number {
    return (this.page - 1) * this.size + 1;
  }

  protected get rangeEnd(): number {
    return Math.min(this.page * this.size, this.total);
  }

  // The current size is always listed, otherwise the select would show a wrong number
  protected get sizeOptions(): number[] {
    return this.pageSizeOptions.includes(this.size) ? this.pageSizeOptions : [...this.pageSizeOptions, this.size].sort((a, b) => a - b);
  }

  // First and last page are always shown, '…' stands for at least two pages
  protected get items(): ScPageItem[] {
    const last = this.totalPages;
    const fullCount = this.siblings * 2 + 5;
    if (last <= fullCount) return this.range(1, last);

    const leftSibling = this.page - this.siblings;
    const rightSibling = this.page + this.siblings;
    const edgeCount = this.siblings * 2 + 3;

    if (leftSibling <= 3) {
      return [...this.range(1, edgeCount), 'end-ellipsis', last];
    }
    if (rightSibling >= last - 2) {
      return [1, 'start-ellipsis', ...this.range(last - edgeCount + 1, last)];
    }
    return [1, 'start-ellipsis', ...this.range(leftSibling, rightSibling), 'end-ellipsis', last];
  }

  protected goTo(target: number): void {
    const next = Math.min(Math.max(1, target), this.totalPages);
    if (next === this.requestedPage) return;
    this.requestedPage = next;
    this.currentPageChange.emit(next);
    this.emitChange();
  }

  protected onSizeChange(value: string): void {
    const pageChanged = this.requestedPage !== 1;
    this.size = Number(value);
    this.requestedPage = 1;
    this.limitChange.emit(this.size);
    if (pageChanged) this.currentPageChange.emit(1);
    this.emitChange();
  }

  private emitChange(): void {
    this.changePage.emit({ skip: (this.page - 1) * this.size, take: this.size });
  }

  private toPositive(value: number, fallback: number): number {
    const number = Math.floor(Number(value));
    return number >= 1 ? number : fallback;
  }

  private range(from: number, to: number): number[] {
    return Array.from({ length: to - from + 1 }, (_, index) => from + index);
  }
}
