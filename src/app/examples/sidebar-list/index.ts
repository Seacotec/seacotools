import { ComponentDoc } from '../../docs/models';
import { SidebarListSingleExample } from './single.example';
import { SidebarListMultipleExample } from './multiple.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'One selected item',
      description: 'For a master and detail page. Fold the list to a rail with the arrows.',
      component: SidebarListSingleExample,
      file: 'sidebar-list/single.example',
    },
    {
      title: 'Several selected items',
      description:
        'multiple with selectedIds, for example to compare vessels. The footer slot holds more filters.',
      component: SidebarListMultipleExample,
      file: 'sidebar-list/multiple.example',
    },
  ],
  notes: [
    'Below the xl width the list turns into a bar that opens on click. toggleLabel and toggleText fill that bar.',
    'Search looks at title and subtitle. Put other texts, such as a client number, into searchText.',
    'The rail is available from the xl width. Bind [(collapsed)] to give the content next to it the free space.',
  ],
};
