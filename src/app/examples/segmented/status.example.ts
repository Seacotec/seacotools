import { Component, signal } from '@angular/core';
import { ScSegmentOption, ScSegmentedComponent } from 'seacotools';

@Component({
  selector: 'example-segmented-status',
  imports: [ScSegmentedComponent],
  template: ` <sc-segmented appearance="track" [options]="options" [(value)]="status" /> `,
})
export class SegmentedStatusExample {
  protected readonly status = signal('all');
  protected readonly options: ScSegmentOption<string>[] = [
    { value: 'all', label: 'All', count: 126 },
    { value: 'valid', label: 'Valid', count: 118, dot: 'success' },
    { value: 'expiring', label: 'Expiring', count: 6, dot: 'warning' },
    { value: 'expired', label: 'Expired', count: 2, dot: 'danger' },
  ];
}
