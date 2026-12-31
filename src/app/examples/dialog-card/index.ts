import { ComponentDoc } from '../../docs/models';
import { DialogCardDetailsExample } from './details.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Labels and values',
      description: 'cssClass takes the grid of the content.',
      component: DialogCardDetailsExample,
      file: 'dialog-card/details.example',
    },
  ],
  notes: [
    'A plain surface for grouping content. It works outside dialogs too, where the sc-card CSS class is often enough.',
  ],
};
