import { Component, signal } from '@angular/core';
import {
  ScEmptyStateComponent,
  ScLoadingPlaceholderComponent,
  ScSegmentOption,
  ScSegmentedComponent,
} from 'seacotools';

@Component({
  selector: 'example-loading-placeholder-states',
  imports: [ScEmptyStateComponent, ScLoadingPlaceholderComponent, ScSegmentedComponent],
  template: `
    <div class="max-w-md">
      <sc-segmented appearance="track" [options]="options" [(value)]="state" />
      <div class="mt-4 min-h-28 text-sm">
        @switch (state()) {
          @case ('loading') {
            <sc-loading-placeholder [lines]="3" />
          }
          @case ('empty') {
            <sc-empty-state title="No port calls" description="Nothing is planned for this week." />
          }
          @case ('loaded') {
            <p>Rotterdam, 14 March</p>
            <p class="mt-2">Hamburg, 17 March</p>
          }
        }
      </div>
    </div>
  `,
})
export class LoadingPlaceholderStatesExample {
  protected readonly state = signal('loading');
  protected readonly options: ScSegmentOption<string>[] = [
    { value: 'loading', label: 'Loading' },
    { value: 'empty', label: 'Empty' },
    { value: 'loaded', label: 'Loaded' },
  ];
}
