import { ScMultiSelectComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { MultiSelectLimitExample } from './limit.example';
import { MultiSelectGroupedExample } from './grouped.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScMultiSelectComponent,
    frame: 'w-80',
    fixed: { options: ['Coal', 'Grain', 'Iron ore', 'Steel coils', 'Fertiliser'] },
    fixedCode: ['[options]="cargoes"'],
    controls: [
      { name: 'label', kind: 'text', value: 'Cargo' },
      { name: 'placeholder', kind: 'text', value: 'Select…' },
      { name: 'searchable', kind: 'boolean', value: true },
      { name: 'addTag', kind: 'boolean', value: false },
      { name: 'disableClear', kind: 'boolean', value: false },
      { name: 'customHeight', kind: 'select', options: ['md', 'lg', 'xl'], value: 'md' },
      { name: 'required', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Limit the selection',
      description: 'maxSelectedItems stops the user after a number of items.',
      component: MultiSelectLimitExample,
      file: 'multi-select/limit.example',
    },
    {
      title: 'Objects in groups',
      description: 'displayKey for the text and groupBy for the headings.',
      component: MultiSelectGroupedExample,
      file: 'multi-select/grouped.example',
    },
  ],
  notes: [
    'The control always holds an array, with full objects when the options are objects.',
    'The height is fixed. Use customHeight lg or xl when people usually pick many items.',
  ],
};
