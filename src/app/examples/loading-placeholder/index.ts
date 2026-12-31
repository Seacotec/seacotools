import { ScLoadingPlaceholderComponent } from 'seacotools';
import { ComponentDoc } from '../../docs/models';
import { LoadingPlaceholderStatesExample } from './states.example';

export const doc: ComponentDoc = {
  playground: {
    component: ScLoadingPlaceholderComponent,
    frame: 'w-72',
    controls: [{ name: 'lines', kind: 'number', value: 3 }],
  },
  examples: [
    {
      title: 'Loading, empty and loaded',
      description: 'The three states of a list in one place.',
      component: LoadingPlaceholderStatesExample,
      file: 'loading-placeholder/states.example',
    },
  ],
  notes: [
    'For a single number use the loading input of sc-stat, or the sc-skeleton CSS class for any other shape.',
  ],
};
