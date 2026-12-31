import { ScRatingScaleComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { RatingScaleCardExample } from './card.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScRatingScaleComponent,
    frame: 'w-80',
    controls: [
      { name: 'zone', kind: 'select', options: ['A', 'B', 'C', 'D', 'E'], value: 'C' },
      { name: 'position', kind: 'number', value: 52 },
    ],
  },
  examples: [
    {
      title: 'Rating of a vessel',
      description:
        'Together with sc-rating: the letter for a quick look, the scale for how close the next zone is.',
      component: RatingScaleCardExample,
      file: 'rating-scale/card.example',
    },
  ],
  notes: [
    'zone and position are independent. Calculate both from the same number, so that the marker stands in the highlighted zone.',
    'Set label, so that screen readers can read out the result.',
  ],
};
