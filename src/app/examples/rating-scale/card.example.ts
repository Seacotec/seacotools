import { Component, computed, signal } from '@angular/core';
import { ScRatingComponent, ScRatingScaleComponent } from 'seacotools';

@Component({
  selector: 'example-rating-scale-card',
  imports: [ScRatingComponent, ScRatingScaleComponent],
  template: `
    <div class="sc-card max-w-sm p-4">
      <div class="flex items-center justify-between">
        <div>
          <p class="sc-label">CII 2025</p>
          <p class="sc-value">MV Baltic Star</p>
        </div>
        <sc-rating [value]="zone()" size="lg" />
      </div>
      <sc-rating-scale
        class="mt-4 block"
        [zone]="zone()"
        [position]="position()"
        [label]="'Rating ' + zone()"
      />
      <input
        class="mt-4 w-full"
        type="range"
        min="0"
        max="99"
        aria-label="Position"
        [value]="position()"
        (input)="position.set($any($event.target).valueAsNumber)"
      />
    </div>
  `,
})
export class RatingScaleCardExample {
  protected readonly position = signal(46);
  protected readonly zone = computed(() => 'ABCDE'[Math.floor(this.position() / 20)]);
}
