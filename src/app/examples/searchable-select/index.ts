import { ScSearchableSelectComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { SearchableSelectObjectsExample } from './objects.example';
import { SearchableSelectGroupedExample } from './grouped.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScSearchableSelectComponent,
    frame: 'w-72',
    fixed: { options: ['Rotterdam', 'Hamburg', 'Izmir', 'Singapore', 'Houston', 'Santos'] },
    fixedCode: ['[options]="ports"'],
    controls: [
      { name: 'label', kind: 'text', value: 'Port of loading' },
      { name: 'placeholder', kind: 'text', value: 'Search…' },
      { name: 'searchable', kind: 'boolean', value: true },
      { name: 'addTag', kind: 'boolean', value: false },
      { name: 'required', kind: 'boolean', value: false },
      {
        name: 'errors',
        kind: 'boolean',
        value: false,
        on: { required: true },
        code: '[errors]="form.controls.port.errors"',
      },
      { name: 'showAllErrors', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Search in objects',
      description:
        'displayKey picks the text. Type a few letters and watch the value change before you select.',
      component: SearchableSelectObjectsExample,
      file: 'searchable-select/objects.example',
    },
    {
      title: 'Grouped options',
      description: 'groupBy uses a property of the objects as heading.',
      component: SearchableSelectGroupedExample,
      file: 'searchable-select/grouped.example',
    },
  ],
  notes: [
    'While the user types, the control receives the typed text. It holds an option only after a selection, so check the type of the value before you use it.',
    'The dropdown is attached to the body, so dialogs and scrolling panels do not cut it off. Change this with appendTo.',
  ],
};
