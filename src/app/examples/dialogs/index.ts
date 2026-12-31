import { ComponentDoc } from '../../docs/models';
import { DialogsConfirmExample } from './confirm.example';
import { DialogsMessagesExample } from './messages.example';
import { DialogsToastsExample } from './toasts.example';
import { DialogsSpinnerExample } from './spinner.example';
import { DialogsCustomExample } from './custom.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Ask before an action',
      description:
        'dialogDeleteConfirmation has a fixed text. dialogConfirmation takes your own title, message and buttons.',
      component: DialogsConfirmExample,
      file: 'dialogs/confirm.example',
    },
    {
      title: 'Tell the user something',
      description: 'Four ready-made dialogs with one button.',
      component: DialogsMessagesExample,
      file: 'dialogs/messages.example',
    },
    {
      title: 'Toasts',
      description: 'Short feedback that disappears by itself. The second argument takes ngx-toastr options.',
      component: DialogsToastsExample,
      file: 'dialogs/toasts.example',
    },
    {
      title: 'Spinner over the page',
      description: 'Show it while a request blocks the whole page, and always hide it, also after an error.',
      component: DialogsSpinnerExample,
      file: 'dialogs/spinner.example',
    },
    {
      title: 'Your own dialog',
      description:
        'dialogCommon opens any component. Pass data in, get the result back when the dialog closes.',
      component: DialogsCustomExample,
      file: 'dialogs/custom.example',
      extraFiles: ['dialogs/agent-dialog'],
    },
  ],
  notes: [
    'With sc-dialog-header in your own dialog pass closeButton: false, otherwise there are two close buttons.',
    'Inject ScHelperService. A dialog opens as soon as you call the method. Subscribe only when you need the result.',
    'Dialog messages are rendered as HTML, so simple tags such as <strong> work. Do not put unchecked user input into them.',
    'Toasts need provideToastr or ToastrModule.forRoot() in app.config.ts. The spinner needs an ngx-spinner element in the root component.',
    'When the user closes a confirmation with Escape, the result is undefined. Treat everything except true as "no".',
    'Import the stylesheet ngx-toastr/toastr in styles.css.',
  ],
};
