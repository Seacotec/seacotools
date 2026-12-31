import { Component, computed, signal } from '@angular/core';
import { ScPaginatorComponent } from 'seacotools';

@Component({
  selector: 'example-paginator-slice',
  imports: [ScPaginatorComponent],
  template: `
    <ul class="mb-4 grid gap-1 text-sm sm:grid-cols-2">
      @for (voyage of visible(); track voyage) {
        <li>{{ voyage }}</li>
      }
    </ul>
    <sc-paginator
      [total]="voyages.length"
      [(currentPage)]="page"
      [(limit)]="limit"
      [pageSizeOptions]="[6, 12]"
    />
  `,
})
export class PaginatorSliceExample {
  protected readonly voyages = Array.from({ length: 40 }, (_, index) => `Voyage ${2600 + index}`);
  protected readonly limit = signal(6);
  protected readonly page = signal(1);
  protected readonly visible = computed(() =>
    this.voyages.slice((this.page() - 1) * this.limit(), this.page() * this.limit()),
  );
}
