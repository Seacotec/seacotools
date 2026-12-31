import { ScSegmentedComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { SegmentedPeriodExample } from './period.example';
import { SegmentedStatusExample } from './status.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScSegmentedComponent,
    fixed: {
      options: [
        { value: 7, label: '7 days' },
        { value: 14, label: '14 days' },
        { value: 30, label: '30 days' },
      ],
      value: 14,
    },
    fixedCode: ['[options]="windows"', '[(value)]="days"'],
    bindings: { value: 'valueChange' },
    frame: 'w-full max-w-md',
    controls: [{ name: 'appearance', kind: 'select', options: ['pill', 'track'], value: 'pill' }],
  },
  examples: [
    {
      title: 'Choose a period',
      description: 'Bind a signal with [(value)]. The type of the value follows the options.',
      component: SegmentedPeriodExample,
      file: 'segmented/period.example',
    },
    {
      title: 'Status filter with counts',
      description: 'The track appearance with a coloured dot and a count per option.',
      component: SegmentedStatusExample,
      file: 'segmented/status.example',
    },
  ],
  notes: [
    'Best for two to five short options. With more, use sc-select.',
    'value can be any type. Numbers and enums work without conversion.',
  ],
};
