import { ScRatingComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { RatingScaleExample } from './scale.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScRatingComponent,
    controls: [
      { name: 'value', kind: 'select', options: ['A', 'B', 'C', 'D', 'E', ''], value: 'B' },
      { name: 'size', kind: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    ],
  },
  examples: [
    {
      title: 'A to E and no rating',
      description: 'An empty value shows a dash, for vessels that have no rating yet.',
      component: RatingScaleExample,
      file: 'rating/scale.example',
    },
  ],
  notes: ['The colours come from the --sc-rating-* CSS variables and follow light and dark mode.'],
};
