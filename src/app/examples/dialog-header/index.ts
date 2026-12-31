import { ScDialogHeaderComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { DialogHeaderLayoutExample } from './layout.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScDialogHeaderComponent,
    frame: 'w-96 max-w-full',
    controls: [
      { name: 'title', kind: 'text', value: 'Agent details' },
      { name: 'subtitle', kind: 'text', value: 'Port of Halmstad' },
      {
        name: 'icon',
        kind: 'select',
        options: ['', 'user-circle', 'document-text', 'map-pin'],
        value: 'user-circle',
      },
    ],
  },
  examples: [
    {
      title: 'Header and cards',
      description: 'The usual content of a dialog: a header, then one or more cards.',
      component: DialogHeaderLayoutExample,
      file: 'dialog-header/layout.example',
    },
  ],
  notes: [
    'The close button only emits (closeClick). Call close() on your DialogRef there.',
    'See "Dialogs, toasts and spinner" for a complete dialog.',
  ],
};
