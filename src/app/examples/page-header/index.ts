import { ComponentDoc } from '../../docs/models';
import { PageHeaderVesselExample } from './vessel.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Header of a detail page',
      description: 'Caption, title and facts as inputs; badges and buttons in slots.',
      component: PageHeaderVesselExample,
      file: 'page-header/vessel.example',
    },
  ],
  notes: [
    'hideBelow removes less important facts on narrow screens.',
    'A fact without a value is still listed. Leave it out of the array when it does not apply.',
  ],
};
