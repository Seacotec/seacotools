import { Component, computed, signal } from '@angular/core';
import { ScChipComponent } from 'seacotools';

@Component({
  selector: 'example-chip-filters',
  imports: [ScChipComponent],
  template: `
    <div class="flex flex-wrap gap-2">
      @for (category of categories; track category) {
        <sc-chip [selected]="active().has(category)" (chipClick)="toggle(category)">{{ category }}</sc-chip>
      }
    </div>
    <p class="mt-3 text-sm text-sc-subtle">Showing: {{ summary() }}</p>
  `,
})
export class ChipFiltersExample {
  protected readonly categories = ['Regulatory', 'Technical', 'Safety', 'Crew'];
  protected readonly active = signal(new Set(['Technical']));
  protected readonly summary = computed(() => [...this.active()].join(', ') || 'all documents');

  protected toggle(category: string): void {
    const next = new Set(this.active());
    if (!next.delete(category)) next.add(category);
    this.active.set(next);
  }
}
