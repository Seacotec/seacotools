import { ComponentDoc } from '../../docs/models';
import { TabsBasicExample } from './basic.example';
import { TabsActionsExample } from './actions.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Tabs with content',
      description: 'Bind the active tab and switch the content below it.',
      component: TabsBasicExample,
      file: 'tabs/basic.example',
    },
    {
      title: 'Action next to the tabs',
      description: 'Content with the scTabsActions attribute sits at the right end of the bar.',
      component: TabsActionsExample,
      file: 'tabs/actions.example',
    },
  ],
  notes: [
    'sc-tabs draws the tab bar only. Show the content yourself, for example with @switch.',
    'To keep the tab in the address bar, take value from a query parameter and navigate in (valueChange).',
  ],
};
