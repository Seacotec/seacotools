import { ScButtonComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { ButtonAppearancesExample } from './appearances.example';
import { ButtonSizesExample } from './sizes.example';
import { ButtonBusyExample } from './busy.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScButtonComponent,
    content: 'Save voyage',
    controls: [
      {
        name: 'appearance',
        kind: 'select',
        options: ['default', 'outline', 'soft', 'pills'],
        value: 'default',
      },
      {
        name: 'color',
        kind: 'select',
        options: ['blue', 'dark', 'light', 'green', 'red', 'yellow', 'purple', 'gray'],
        value: 'blue',
      },
      { name: 'size', kind: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl'], value: 'base' },
      {
        name: 'iconName',
        kind: 'select',
        options: ['', 'check', 'plus', 'trash', 'paper-airplane'],
        value: '',
      },
      { name: 'disabled', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Appearances and colours',
      description:
        'Four appearances in eight colours. Pick the colour by meaning: green confirms, red deletes, yellow warns.',
      component: ButtonAppearancesExample,
      file: 'button/appearances.example',
    },
    {
      title: 'Sizes and icons',
      description: 'Five sizes. Set iconName to put an icon in front of the text; it scales with the button.',
      component: ButtonSizesExample,
      file: 'button/sizes.example',
    },
    {
      title: 'Saving state',
      description: 'Disable the button while a request runs, so the user cannot send it twice.',
      component: ButtonBusyExample,
      file: 'button/busy.example',
    },
  ],
  notes: [
    'Use (buttonClick) for the action. It never fires while the button is disabled.',
    'type is "button" by default. Set type="submit" for the button that submits a form.',
    'Use one default button for the main action of a view, and outline or soft for everything next to it.',
  ],
};
