import { ScPanelComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { PanelSlotsExample } from './slots.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScPanelComponent,
    content: 'Content of the panel',
    frame: 'w-96 max-w-full',
    controls: [
      { name: 'title', kind: 'text', value: 'Port calls' },
      { name: 'titleSuffix', kind: 'text', value: 'NLRTM' },
      { name: 'titleBadge', kind: 'text', value: '12' },
      { name: 'subtitle', kind: 'text', value: 'Next 14 days' },
      { name: 'headerAlign', kind: 'select', options: ['baseline', 'center'], value: 'baseline' },
      { name: 'headerDivider', kind: 'boolean', value: false },
      { name: 'padded', kind: 'boolean', value: true },
    ],
  },
  examples: [
    {
      title: 'All slots',
      description: 'Icon, actions, toolbar and footer around a list that scrolls.',
      component: PanelSlotsExample,
      file: 'panel/slots.example',
    },
  ],
  notes: [
    'The header, with its icon, center and actions slots, appears only when title is set.',
    'Give the parent a height to make the body scroll while header, toolbar and footer stay in place.',
  ],
};
