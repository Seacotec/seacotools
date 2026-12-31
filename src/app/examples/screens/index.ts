import { Example } from '../../docs/models';
import { DashboardExample } from './dashboard.example';
import { VesselFileExample } from './vessel-file.example';
import { VesselsExample } from './vessels.example';

export const SCREENS: Record<string, Example> = {
  dashboard: {
    title: 'Fleet dashboard',
    description: '',
    component: DashboardExample,
    file: 'screens/dashboard.example',
    extraFiles: ['screens/fleet.data'],
  },
  vessels: {
    title: 'Vessel list',
    description: '',
    component: VesselsExample,
    file: 'screens/vessels.example',
    extraFiles: ['screens/vessel-dialog', 'screens/fleet.data'],
  },
  'vessel-file': {
    title: 'Vessel file',
    description: '',
    component: VesselFileExample,
    file: 'screens/vessel-file.example',
    extraFiles: ['screens/fleet.data'],
  },
};
