import { ScInputComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { InputFormControlExample } from './form-control.example';
import { InputStatesExample } from './states.example';
import { InputNgModelExample } from './ng-model.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScInputComponent,
    frame: 'w-72',
    controls: [
      { name: 'label', kind: 'text', value: 'Vessel name' },
      { name: 'placeholder', kind: 'text', value: 'MV Baltic Star' },
      { name: 'variant', kind: 'select', options: ['default', 'floatingLabel'], value: 'default' },
      {
        name: 'inputType',
        kind: 'select',
        options: ['text', 'number', 'email', 'password', 'tel'],
        value: 'text',
      },
      { name: 'questionMark', kind: 'text', value: '' },
      { name: 'required', kind: 'boolean', value: true },
      {
        name: 'errors',
        kind: 'boolean',
        value: false,
        on: { required: true },
        code: '[errors]="form.controls.name.errors"',
      },
      { name: 'showAllErrors', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'With a form control',
      description: 'The usual case: a reactive form control, its validators and its errors.',
      component: InputFormControlExample,
      file: 'input/form-control.example',
    },
    {
      title: 'Variants and states',
      description: 'Help text, floating label, disabled and an error that is shown right away.',
      component: InputStatesExample,
      file: 'input/states.example',
    },
    {
      title: 'Without a form',
      description: 'ngModel works too, for a single field that does not need validation.',
      component: InputNgModelExample,
      file: 'input/ng-model.example',
    },
  ],
  notes: [
    'required only draws the asterisk. The check itself comes from Validators.required on the control.',
    'Errors stay hidden until the user leaves the field, or until showAllErrors is true. Set it after a failed submit.',
    'To disable the field, disable the form control. There is no disabled input.',
    'With inputType="number" the control still holds text. Convert it before you calculate.',
  ],
};
