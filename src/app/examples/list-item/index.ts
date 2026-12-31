import { ScListItemComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { ListItemSelectableExample } from './selectable.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScListItemComponent,
    frame: 'w-80',
    controls: [
      { name: 'title', kind: 'text', value: 'Rotterdam' },
      { name: 'titleSuffix', kind: 'text', value: 'NLRTM' },
      { name: 'meta', kind: 'text', value: '2 days' },
      { name: 'subtitle', kind: 'text', value: '3 calls planned' },
      { name: 'selected', kind: 'boolean', value: false },
    ],
  },
  examples: [
    {
      title: 'Selectable list',
      description: 'Leading icon, status and badges go into slots; the selection is yours to keep.',
      component: ListItemSelectableExample,
      file: 'list-item/selectable.example',
    },
  ],
  notes: [
    'The item has no output of its own. Put (click) on the host element.',
    'Inside sc-panel set [padded]="false", so the rows reach the edges.',
  ],
};
