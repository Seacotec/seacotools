import { ComponentDoc } from '../../docs/models';
import { FormsAllFieldsExample } from './all-fields.example';
import { FormsSubmitExample } from './submit.example';
import { FormsValidatorsExample } from './validators.example';
import { FormsCustomMessageExample } from './custom-message.example';
import { FormsErrorSummaryExample } from './error-summary.example';
import { FormsChangesExample } from './changes.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Check on submit',
      description: 'Submit the empty form: showAllErrors reveals every message at once.',
      component: FormsSubmitExample,
      file: 'forms/submit.example',
    },
    {
      title: 'Validators of the library',
      description:
        'numeric limits the decimals, password checks the strength, passwordMatch compares two fields of the group.',
      component: FormsValidatorsExample,
      file: 'forms/validators.example',
    },
    {
      title: 'Your own validator and message',
      description: 'An error object with a message property is shown as it is.',
      component: FormsCustomMessageExample,
      file: 'forms/custom-message.example',
    },
    {
      title: 'List of all errors',
      description: 'ValidatorHelperService reads the errors of a whole form, for a summary above it.',
      component: FormsErrorSummaryExample,
      file: 'forms/error-summary.example',
    },
    {
      title: 'Send only what changed',
      description: 'getChangedProperties of ScHelperService compares the form with the loaded data.',
      component: FormsChangesExample,
      file: 'forms/changes.example',
    },
    {
      title: 'All fields side by side',
      description:
        'Every field in the same state, to compare them. The year picker has no error or disabled state.',
      component: FormsAllFieldsExample,
      file: 'forms/all-fields.example',
    },
  ],
  notes: [
    'Give every field its control twice: formControlName for the value and [errors] for the messages.',
    'Built-in messages exist for required, email, minlength, maxlength, min, max, pattern, mismatch and passwordMismatch.',
    'For your own validator return { yourKey: "Your text" } or { yourKey: { message: "Your text" } }. The field shows that text.',
    'sc-time-picker shows its errors with submitted, all other fields with showAllErrors.',
  ],
};
