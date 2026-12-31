import { Component, computed, signal } from '@angular/core';
import { ScInsightComponent } from 'seacotools';

@Component({
  selector: 'example-insight-toggle',
  imports: [ScInsightComponent],
  template: `
    <sc-insight
      tone="bad"
      icon="exclamation-triangle"
      activeLabel="filtered"
      [clickable]="true"
      [active]="onlyLate()"
      (insightClick)="onlyLate.set(!onlyLate())"
      >2 vessels are behind schedule</sc-insight
    >
    <ul class="mt-4 flex flex-col gap-1 text-sm">
      @for (vessel of shown(); track vessel.name) {
        <li>
          {{ vessel.name }} <span class="text-sc-subtle">{{ vessel.late ? 'late' : 'on time' }}</span>
        </li>
      }
    </ul>
  `,
})
export class InsightToggleExample {
  private readonly vessels = [
    { name: 'MV Baltic Star', late: true },
    { name: 'MV Nordic Wave', late: false },
    { name: 'MV Pacific Dawn', late: true },
  ];
  protected readonly onlyLate = signal(false);
  protected readonly shown = computed(() => this.vessels.filter((vessel) => !this.onlyLate() || vessel.late));
}
