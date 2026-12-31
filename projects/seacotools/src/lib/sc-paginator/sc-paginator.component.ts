import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

export interface ScPageChange {
  take: number;
  skip: number;
}

type ScPageItem = number | 'start-ellipsis' | 'end-ellipsis';

@Component({
  selector: 'sc-paginator',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [ScIconComponent],
  templateUrl: './sc-paginator.component.html',
})
export class ScPaginatorComponent implements OnChanges {
  @Input() total = 0;
  @Input() limit = 10; // rows per page
  @Input() currentPage = 1;
  @Input() pageSizeOptions: number[] = []; // shows a rows-per-page select when not empty
  @Input() siblings = 1; // page numbers shown on each side of the current page
  @Input() ariaLabel = 'Pagination';
  @Output() changePage = new EventEmitter<ScPageChange>(); // same shape as the app-paginator output
  @Output() limitChange = new EventEmitter<number>();

  page = 1;
  size = 10;

  navButtonClasses =
    'inline-flex size-9 cursor-pointer items-center justify-center rounded-sc-control border border-sc-border bg-sc-card text-sc-text transition-colors hover:border-sc-primary-ring hover:bg-sc-primary-soft hover:text-sc-primary-soft-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-primary/40 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:text-sc-subtle disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-sc-subtle';
  pageButtonClasses =
    'inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-sc-control px-2 text-sm font-semibold tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-primary/40';
  pageIdleClasses = 'text-sc-text hover:bg-sc-primary-soft hover:text-sc-primary-soft-fg';
  pageActiveClasses = 'bg-blue-100 font-bold text-blue-700 ring-1 ring-inset ring-blue-400 dark:bg-sc-primary/25 dark:text-sc-primary-soft-fg dark:ring-sc-primary';

  ngOnChanges(): void {
    this.size = Math.max(1, this.limit);
    this.page = this.clamp(this.currentPage);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.total / this.size));
  }

  get rangeStart(): number {
    return this.total === 0 ? 0 : (this.page - 1) * this.size + 1;
  }

  get rangeEnd(): number {
    return Math.min(this.page * this.size, this.total);
  }

  // First and last page are always shown, '…' fills the gaps
  get items(): ScPageItem[] {
    const last = this.totalPages;
    const fullCount = this.siblings * 2 + 5;
    if (last <= fullCount) return Array.from({ length: last }, (_, index) => index + 1);

    const leftSibling = Math.max(this.page - this.siblings, 1);
    const rightSibling = Math.min(this.page + this.siblings, last);
    const showStartEllipsis = leftSibling > 2;
    const showEndEllipsis = rightSibling < last - 1;
    const edgeCount = this.siblings * 2 + 3;

    if (!showStartEllipsis) {
      return [...this.range(1, edgeCount), 'end-ellipsis', last];
    }
    if (!showEndEllipsis) {
      return [1, 'start-ellipsis', ...this.range(last - edgeCount + 1, last)];
    }
    return [1, 'start-ellipsis', ...this.range(leftSibling, rightSibling), 'end-ellipsis', last];
  }

  goTo(target: number): void {
    const next = this.clamp(target);
    if (next === this.page) return;
    this.page = next;
    this.emitChange();
  }

  onSizeChange(value: string): void {
    this.size = Number(value);
    this.page = 1;
    this.limitChange.emit(this.size);
    this.emitChange();
  }

  private emitChange(): void {
    this.changePage.emit({ skip: (this.page - 1) * this.size, take: this.size });
  }

  private clamp(target: number): number {
    return Math.min(Math.max(1, target), this.totalPages);
  }

  private range(from: number, to: number): number[] {
    return Array.from({ length: to - from + 1 }, (_, index) => from + index);
  }
}
