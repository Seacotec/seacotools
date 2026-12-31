import { ComponentDoc } from '../../docs/models';
import { DatePickerDateExample } from './date.example';
import { DatePickerDateTimeExample } from './date-time.example';
import { DatePickerRangeExample } from './range.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Date only',
      description: 'Click the field or type a date. The value below is what your form receives.',
      component: DatePickerDateExample,
      file: 'date-picker/date.example',
    },
    {
      title: 'Date and time, local and UTC',
      description: 'The same moment in both time zones. Pass flatpickr options through options.',
      component: DatePickerDateTimeExample,
      file: 'date-picker/date-time.example',
    },
    {
      title: 'From and to',
      description: 'Use the first date as the minimum of the second one.',
      component: DatePickerRangeExample,
      file: 'date-picker/range.example',
    },
  ],
  notes: [
    'The control receives an ISO text such as 2026-03-14T09:30:00.000Z, or null when the field is cleared.',
    'timezone="local" reads and shows the time of the user. timezone="utc" shows UTC, which suits port times that must look the same everywhere.',
    'minDate and maxDate can change at any time. A value outside the range is not shown until the range allows it.',
    'flatpickr needs its stylesheet: import flatpickr/dist/flatpickr.min.css in styles.css.',
  ],
};
