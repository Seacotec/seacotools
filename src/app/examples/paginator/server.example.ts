import { Component, signal } from '@angular/core';
import { ScLoadingPlaceholderComponent, ScPageChange, ScPaginatorComponent } from 'seacotools';

@Component({
  selector: 'example-paginator-server',
  imports: [ScLoadingPlaceholderComponent, ScPaginatorComponent],
  template: `
    <div class="mb-4 min-h-28 text-sm">
      @if (loading()) {
        <sc-loading-placeholder [lines]="4" />
      } @else {
        <ul>
          @for (entry of entries(); track entry) {
            <li>{{ entry }}</li>
          }
        </ul>
      }
    </div>
    <sc-paginator [total]="total()" [limit]="5" (changePage)="load($event)" />
  `,
})
export class PaginatorServerExample {
  protected readonly loading = signal(false);
  protected readonly entries = signal<string[]>([]);
  protected readonly total = signal(0);

  constructor() {
    this.load({ skip: 0, take: 5 });
  }

  protected load({ skip, take }: ScPageChange): void {
    this.loading.set(true);
    // Your request goes here. The total may grow between two pages.
    setTimeout(() => {
      this.total.update((total) => (total || 1240) + 1);
      this.entries.set(Array.from({ length: take }, (_, index) => `Log entry ${skip + index + 1}`));
      this.loading.set(false);
    }, 600);
  }
}
