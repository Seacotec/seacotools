import { Component, signal } from '@angular/core';
import { ScSegmentOption, ScSegmentedComponent } from 'seacotools';

@Component({
  selector: 'example-segmented-period',
  imports: [ScSegmentedComponent],
  template: `
    <div class="max-w-md">
      <sc-segmented [options]="windows" [(value)]="days" />
      <p class="mt-3 text-sm text-sc-subtle">Port calls of the next {{ days() }} days</p>
    </div>
  `,
})
export class SegmentedPeriodExample {
  protected readonly days = signal(14);
  protected readonly windows: ScSegmentOption<number>[] = [
    { value: 7, label: '7 days' },
    { value: 14, label: '14 days' },
    { value: 30, label: '30 days' },
  ];
}
