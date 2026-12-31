import { Component } from '@angular/core';
import { ScRatingComponent } from 'seacotools';

@Component({
  selector: 'example-rating-scale',
  imports: [ScRatingComponent],
  template: `
    <div class="flex items-center gap-2">
      @for (rating of ratings; track rating) {
        <sc-rating [value]="rating" size="lg" />
      }
    </div>
  `,
})
export class RatingScaleExample {
  protected readonly ratings = ['A', 'B', 'C', 'D', 'E', null];
}
