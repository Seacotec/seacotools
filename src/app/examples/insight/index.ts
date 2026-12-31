import { ScInsightComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { InsightToggleExample } from './toggle.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScInsightComponent,
    content: 'Fuel use fell by 6% this month',
    controls: [
      { name: 'tone', kind: 'select', options: ['neutral', 'good', 'bad'], value: 'good' },
      {
        name: 'icon',
        kind: 'select',
        options: ['sparkles', 'arrow-trending-down', 'arrow-trending-up', 'light-bulb'],
        value: 'sparkles',
      },
      { name: 'clickable', kind: 'boolean', value: false },
      { name: 'active', kind: 'boolean', value: false },
      { name: 'activeLabel', kind: 'text', value: 'highlighted' },
    ],
  },
  examples: [
    {
      title: 'Insight that filters',
      description:
        'clickable turns it into a button. active marks that its filter is applied; a second click clears it.',
      component: InsightToggleExample,
      file: 'insight/toggle.example',
    },
  ],
  notes: ['Write one short finding per insight. The number belongs in the text.'],
};
