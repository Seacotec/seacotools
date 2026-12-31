import { ComponentDoc } from '../../docs/models';
import { SearchInputSignalExample } from './signal.example';
import { SearchInputDebounceExample } from './debounce.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Filter a list',
      description: 'Two-way binding with a signal; the list follows from it.',
      component: SearchInputSignalExample,
      file: 'search-input/signal.example',
    },
    {
      title: 'Search on the server',
      description:
        'With a form control you can wait until the user stops typing before you send the request.',
      component: SearchInputDebounceExample,
      file: 'search-input/debounce.example',
    },
  ],
  notes: ['It works with [(value)] and also as a form control.'],
};
