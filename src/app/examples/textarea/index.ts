import { ScTextareaComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { TextareaCounterExample } from './counter.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScTextareaComponent,
    frame: 'w-80',
    controls: [
      { name: 'label', kind: 'text', value: 'Remarks' },
      { name: 'placeholder', kind: 'text', value: 'Anything the agent should know' },
      { name: 'rows', kind: 'number', value: 3 },
      { name: 'required', kind: 'boolean', value: false },
      {
        name: 'errors',
        kind: 'boolean',
        value: false,
        on: { required: true },
        code: '[errors]="form.controls.remarks.errors"',
      },
      { name: 'showAllErrors', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Length limit with a counter',
      description: 'The control holds the validator; the counter reads its value.',
      component: TextareaCounterExample,
      file: 'textarea/counter.example',
    },
  ],
  notes: [
    'cssClass exists as an input but has no effect in the current version. Put classes on a wrapper element.',
  ],
};
