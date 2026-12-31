import { ScBadgeComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { BadgeTonesExample } from './tones.example';
import { BadgeMappingExample } from './mapping.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScBadgeComponent,
    content: 'In port',
    controls: [
      {
        name: 'tone',
        kind: 'select',
        options: ['success', 'warning', 'danger', 'info', 'neutral', 'primary'],
        value: 'success',
      },
      { name: 'size', kind: 'select', options: ['xs', 'sm', 'md'], value: 'sm' },
      { name: 'dot', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Tones and dot',
      description:
        'Tones carry the meaning. The dot helps in tables, where many badges stand below each other.',
      component: BadgeTonesExample,
      file: 'badge/tones.example',
    },
    {
      title: 'From data to tone',
      description: 'Map your status to a tone in one place and reuse it.',
      component: BadgeMappingExample,
      file: 'badge/mapping.example',
    },
  ],
  notes: [
    'Keep one meaning per tone in the whole app, for example warning for "expires soon" and danger for "expired".',
  ],
};
