import { ScSearchableSelectComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { SearchableSelectObjectsExample } from './objects.example';
import { SearchableSelectGroupedExample } from './grouped.example';
import { SearchableSelectLoadExample } from './load.example';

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
        'displayKey picks the text. The control receives the full object once the user selects one.',
      component: SearchableSelectObjectsExample,
      file: 'searchable-select/objects.example',
    },
    {
      title: 'Grouped options',
      description: 'groupBy uses a property of the objects as heading.',
      component: SearchableSelectGroupedExample,
      file: 'searchable-select/grouped.example',
    },
    {
      title: 'Load options while typing',
      description:
        'searchChange emits the typed text. Type GR, DE or TR to load the ports of that country, for example from your server.',
      component: SearchableSelectLoadExample,
      file: 'searchable-select/load.example',
    },
  ],
  notes: [
    'The control changes only when the user selects or clears an option. Use (searchChange) for the typed text.',
    'With addTag, the user confirms a new value with Enter or a click on it. Text that is not confirmed is dropped.',
    'The dropdown is attached to the body, so dialogs and scrolling panels do not cut it off. Change this with appendTo.',
  ],
};
