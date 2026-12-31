import { ScPaginatorComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { PaginatorServerExample } from './server.example';
import { PaginatorSliceExample } from './slice.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScPaginatorComponent,
    frame: 'w-full',
    wide: true,
    fixed: { pageSizeOptions: [10, 25, 50] },
    fixedCode: ['[pageSizeOptions]="[10, 25, 50]"', '(changePage)="load($event)"'],
    bindings: { limit: 'limitChange', currentPage: 'currentPageChange' },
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
      description: 'Bind the page and the rows per page both ways and cut the list.',
      component: PaginatorSliceExample,
      file: 'paginator/slice.example',
    },
    {
      title: 'Pages from the server',
      description:
        '(changePage) gives you skip and take for the request, also when the user changes the rows per page.',
      component: PaginatorServerExample,
      file: 'paginator/server.example',
    },
  ],
  notes: [
    'Load data in one place: with [(currentPage)] and [(limit)], or in (changePage). Changing the rows per page fires all three, so loading in more than one of them sends several requests.',
    'Page numbers appear once the paginator itself is 28rem wide. In a narrower panel it shows "3 / 24".',
    'Go back to page 1 when a filter changes, otherwise the user can end up on a page that no longer exists.',
  ],
};
