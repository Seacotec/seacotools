import { ScCheckboxComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { CheckboxFormExample } from './form.example';
import { CheckboxSelectAllExample } from './select-all.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScCheckboxComponent,
    controls: [{ name: 'label', kind: 'text', value: 'Send a copy to the master' }],
  },
  examples: [
    {
      title: 'In a form',
      description: 'The control holds true or false. Disable the control to disable the box.',
      component: CheckboxFormExample,
      file: 'checkbox/form.example',
    },
    {
      title: 'Select all',
      description: 'Derive the state of the main box from the list.',
      component: CheckboxSelectAllExample,
      file: 'checkbox/select-all.example',
    },
  ],
  notes: ['Use label for plain text, or project your own content when the text needs a link or formatting.'],
};
