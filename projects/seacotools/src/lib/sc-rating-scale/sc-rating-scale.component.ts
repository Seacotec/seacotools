import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

/** A to E bar with a marker, to show where a value sits on the rating scale. The page computes zone and position. */
@Component({
  selector: 'sc-rating-scale',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-rating-scale.component.html',
})
export class ScRatingScaleComponent {
  @Input() zone: string | null | undefined = ''; // zone the marker is in, highlighted: "A" to "E"
  @Input() position = 0; // marker position along the bar, 0 to 100
  @Input() label = ''; // text for screen readers
  @Input() cssClass = '';

  zones = ['A', 'B', 'C', 'D', 'E'];
}
