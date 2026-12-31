import { ScSelectComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { SelectStringsExample } from './strings.example';
import { SelectObjectsExample } from './objects.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScSelectComponent,
    frame: 'w-72',
    fixed: { options: ['Bulk carrier', 'Container ship', 'Tanker', 'General cargo'] },
    fixedCode: ['[options]="types"'],
    controls: [
      { name: 'label', kind: 'text', value: 'Vessel type' },
      { name: 'questionMark', kind: 'text', value: '' },
      { name: 'required', kind: 'boolean', value: true },
      { name: 'firstEmpty', kind: 'boolean', value: true },
      {
        name: 'errors',
        kind: 'boolean',
        value: false,
        on: { required: true },
        code: '[errors]="form.controls.type.errors"',
      },
      { name: 'showAllErrors', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'List of texts',
      description: 'firstEmpty adds an empty option, so the user can clear an optional field.',
      component: SelectStringsExample,
      file: 'select/strings.example',
    },
    {
      title: 'List of objects',
      description: 'keys picks the properties to show. The control receives the full object.',
      component: SelectObjectsExample,
      file: 'select/objects.example',
    },
  ],
  notes: [
    'With objects the control holds the whole object, not an id. Set the start value to an object from the same list.',
    'With objects you need key or keys. Without them every option reads "[object Object]".',
    'For long lists use sc-searchable-select, which lets the user type.',
  ],
};
