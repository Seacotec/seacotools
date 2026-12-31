import { ScIconButtonComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { IconButtonRowActionsExample } from './row-actions.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScIconButtonComponent,
    controls: [
      {
        name: 'icon',
        kind: 'select',
        options: ['pencil-square', 'trash', 'envelope', 'eye', 'arrow-down-tray'],
        value: 'pencil-square',
      },
      { name: 'label', kind: 'text', value: 'Edit vessel' },
      { name: 'tone', kind: 'select', options: ['accent', 'success', 'warning', 'danger'], value: 'accent' },
      { name: 'size', kind: 'select', options: ['sm', 'md'], value: 'sm' },
      { name: 'disabled', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Actions in a row',
      description: 'The tone appears on hover. Add tp from @ngneat/helipopper to the host for a tooltip.',
      component: IconButtonRowActionsExample,
      file: 'icon-button/row-actions.example',
    },
  ],
  notes: [
    'label is not visible. Screen readers use it as the name of the button, so describe the action and not the icon.',
    'The tone colours the icon on hover only, which keeps a table full of actions calm.',
  ],
};
