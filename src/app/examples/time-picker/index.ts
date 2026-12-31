import { ComponentDoc } from '../../docs/models';
import { TimePickerBasicExample } from './basic.example';
import { TimePickerIsoExample } from './iso.example';

export const doc: ComponentDoc = {
  examples: [
    {
      title: 'Time of day',
      description: 'Plain time, limited to working hours.',
      component: TimePickerBasicExample,
      file: 'time-picker/basic.example',
    },
    {
      title: 'ISO value in and out',
      description: 'Changes only the time and keeps the date of the value.',
      component: TimePickerIsoExample,
      file: 'time-picker/iso.example',
    },
  ],
  notes: [
    'Type HH:mm, or open the picker with the clock icon.',
    'A plain "09:30" stays plain. When the start value is an ISO text, the control gets an ISO text back.',
    'Errors appear once submitted is true. This differs from the other fields, which use showAllErrors.',
    'min and max are read once, when the component is created.',
  ],
};
