import { ScStatComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { StatSlotsExample } from './slots.example';
import { StatLoadingExample } from './loading.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScStatComponent,
    frame: 'w-60',
    controls: [
      { name: 'label', kind: 'text', value: 'Fuel used' },
      { name: 'value', kind: 'text', value: '1,234.5 t' },
      {
        name: 'valueClass',
        kind: 'select',
        options: ['', 'text-sc-success-fg', 'text-sc-danger-fg'],
        value: '',
      },
      { name: 'loading', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Icon, hint and action',
      description: 'Three slots around the value: scStatIcon, scStatHint and scStatAction.',
      component: StatSlotsExample,
      file: 'stat/slots.example',
    },
    {
      title: 'While data loads',
      description: 'loading shows a grey bar in place of the value, so the layout does not jump.',
      component: StatLoadingExample,
      file: 'stat/loading.example',
    },
  ],
  notes: ['value is shown as it is. Format numbers and units before you pass them in.'],
};
