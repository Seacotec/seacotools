import { ScYearPickerComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { YearPickerRangeExample } from './range.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScYearPickerComponent,
    frame: 'w-64',
    bindings: { year: 'yearChange' },
    controls: [
      { name: 'year', kind: 'number', value: 2025 },
      { name: 'minYear', kind: 'number', value: 2020 },
      { name: 'maxYear', kind: 'number', value: 2026 },
    ],
  },
  examples: [
    {
      title: 'Year with a date range',
      description: 'Fields with the scYearPickerRange attribute appear below the year.',
      component: YearPickerRangeExample,
      file: 'year-picker/range.example',
    },
  ],
  notes: [
    'maxYear is the current year unless you set it. A link back to it appears when another year is shown.',
  ],
};
