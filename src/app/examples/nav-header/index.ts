import { ComponentDoc } from '../../docs/models';
import { NavHeaderBasicExample } from './basic.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Module navigation',
      description: 'Links and actions, a count, a second group and an actions slot at the end.',
      component: NavHeaderBasicExample,
      file: 'nav-header/basic.example',
    },
  ],
  notes: [
    'An item needs either path, which makes it a link, or action, which runs a function.',
    'groupLabel starts a new group with a small caption. shortLabel is used on narrower screens.',
    'Images for the logo and the title are optional: logoSrc, logoDarkSrc, titleSrc and titleDarkSrc.',
  ],
};
