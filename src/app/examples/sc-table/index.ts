import { ComponentDoc } from '../../docs/models';
import { ScTableBasicExample } from './basic.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Existing usage',
      description: 'Columns and rows as data, with sorting and paging built in.',
      component: ScTableBasicExample,
      file: 'sc-table/basic.example',
    },
  ],
  notes: [
    'To move to the CSS table: write the columns as th elements, the rows with @for, and use sc-paginator for paging.',
    'Sorting changes the order of the array you pass in.',
  ],
};
