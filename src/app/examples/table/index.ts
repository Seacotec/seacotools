import { ComponentDoc } from '../../docs/models';
import { TableBasicExample } from './basic.example';
import { TableSortingExample } from './sorting.example';
import { TableVariantsExample } from './variants.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Table with states',
      description: 'Plain HTML table with classes. Click a row to select it.',
      component: TableBasicExample,
      file: 'table/basic.example',
    },
    {
      title: 'Sortable columns',
      description:
        'Add the sortable class and aria-sort. The arrows follow; the sorting is done in your code.',
      component: TableSortingExample,
      file: 'table/sorting.example',
    },
    {
      title: 'Compact, striped and row actions',
      description:
        'Modifiers go on the table. Row actions stay pale until the row is hovered or has the focus.',
      component: TableVariantsExample,
      file: 'table/variants.example',
    },
  ],
  notes: [
    'The styles come from seacotools.css. There is nothing to import in your component.',
    'Row states: is-selected, is-alt, has-error, is-drop-target. Cell helpers: num, center, nowrap, muted, strong, actions, link.',
    'The header stays visible while scrolling as soon as the wrapper has a height, for example max-h-96.',
    'sc-table-wrap--adaptive on the wrapper makes the rows lower on laptop screens.',
  ],
};
