import { ScChipComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { ChipFiltersExample } from './filters.example';
import { ChipOptionExample } from './option.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScChipComponent,
    content: 'Technical',
    controls: [
      { name: 'selected', kind: 'boolean', value: true },
      { name: 'tone', kind: 'select', options: ['primary', 'warning'], value: 'primary' },
      { name: 'shape', kind: 'select', options: ['pill', 'rounded'], value: 'pill' },
      { name: 'disabled', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Several filters at once',
      description: 'Keep the active filters in a Set and derive the result from it.',
      component: ChipFiltersExample,
      file: 'chip/filters.example',
    },
    {
      title: 'On or off option',
      description: 'The rounded shape with the warning tone suits an option that changes what is shown.',
      component: ChipOptionExample,
      file: 'chip/option.example',
    },
  ],
  notes: [
    'A chip does not change its own state. Update selected in your (chipClick) handler.',
    'Use chips when several filters can be on at once, and sc-segmented when exactly one is active.',
  ],
};
