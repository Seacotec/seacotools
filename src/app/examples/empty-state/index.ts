import { ScEmptyStateComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { EmptyStateActionExample } from './action.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScEmptyStateComponent,
    controls: [
      { name: 'title', kind: 'text', value: 'No voyages yet' },
      { name: 'description', kind: 'text', value: 'Plan the first voyage of this vessel.' },
    ],
  },
  examples: [
    {
      title: 'With an action',
      description: 'Project a button for the next step.',
      component: EmptyStateActionExample,
      file: 'empty-state/action.example',
    },
  ],
  notes: ['Say what is missing and what the user can do about it.'],
};
