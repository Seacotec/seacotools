import { ScDropdownComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { DropdownActionsExample } from './actions.example';
import { DropdownSortByExample } from './sort-by.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScDropdownComponent,
    remount: true,
    frame: 'pb-32',
    fixed: {
      options: [
        { label: 'PDF', value: 'pdf' },
        { label: 'Excel', value: 'xlsx' },
        { label: 'CSV', value: 'csv' },
      ],
    },
    fixedCode: ['[options]="formats"'],
    controls: [
      { name: 'placeholder', kind: 'text', value: 'Export as' },
      { name: 'type', kind: 'select', options: ['button', 'text'], value: 'button' },
      { name: 'changePlaceholderOnSelect', kind: 'boolean', value: false },
      { name: 'optionsWidthClass', kind: 'select', options: ['w-32', 'w-44', 'w-64'], value: 'w-44' },
    ],
  },
  examples: [
    {
      title: 'Menu of actions',
      description: 'Emits the value of the chosen option and keeps its own text.',
      component: DropdownActionsExample,
      file: 'dropdown/actions.example',
    },
    {
      title: 'Inline choice',
      description: 'With type="text" and changePlaceholderOnSelect it works as a quiet sort control.',
      component: DropdownSortByExample,
      file: 'dropdown/sort-by.example',
    },
  ],
  notes: [
    'This is a menu, not a form field. Inside a form use sc-select, sc-searchable-select or sc-multi-select.',
    'type, buttonClasses, optionClasses and optionsWidthClass are read once, when the component is created.',
    'The menu is positioned inside the component, so a parent with overflow hidden cuts it off.',
  ],
};
