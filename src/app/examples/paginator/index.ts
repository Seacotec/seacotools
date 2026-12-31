import { ScPaginatorComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { PaginatorSliceExample } from './slice.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScPaginatorComponent,
    frame: 'w-full',
    fixed: { pageSizeOptions: [10, 25, 50] },
    fixedCode: ['[pageSizeOptions]="[10, 25, 50]"', '(changePage)="load($event)"'],
    bindings: { limit: 'limitChange' },
    controls: [
      { name: 'total', kind: 'number', value: 240 },
      { name: 'limit', kind: 'number', value: 10 },
      { name: 'currentPage', kind: 'number', value: 1 },
      { name: 'siblings', kind: 'number', value: 1 },
    ],
  },
  examples: [
    {
      title: 'Paging a list',
      description: 'Calculate the page from skip and cut the list.',
      component: PaginatorSliceExample,
      file: 'paginator/slice.example',
    },
  ],
  notes: [
    '(changePage) gives you take and skip, ready for a request or for slice().',
    'Go back to page 1 when a filter changes, otherwise the user can end up on a page that no longer exists.',
  ],
};
