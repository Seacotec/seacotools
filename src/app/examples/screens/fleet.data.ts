export type CertificateStatus = 'valid' | 'expiring' | 'expired';

export interface Vessel {
  id: number;
  name: string;
  imo: number;
  type: string;
  flag: string;
  gt: number;
  built: number;
  rating: string;
  position: number;
  fuel: number;
  late: boolean;
  status: CertificateStatus;
}

export const VESSEL_TYPES = ['Bulk carrier', 'Container ship', 'Tanker', 'General cargo'];
export const FLAGS = ['Cyprus', 'Liberia', 'Malta', 'Panama'];

const NAMES = [
  'Baltic Star',
  'Nordic Wave',
  'Pacific Dawn',
  'Atlantic Crest',
  'Aegean Light',
  'Arctic Tern',
  'Coral Bay',
  'Delta Queen',
  'Eastern Trader',
  'Fjord Runner',
  'Golden Strait',
  'Harbour Pride',
  'Island Spirit',
  'Jade River',
  'Kestrel',
  'Levant Breeze',
  'Marmara Sun',
  'North Cape',
  'Ocean Reach',
  'Polar Drift',
  'Quiet Sound',
  'River Meuse',
  'Southern Cross',
  'Tidal Force',
];
const STATUSES: CertificateStatus[] = ['valid', 'valid', 'expiring', 'valid', 'valid', 'expired', 'valid'];

/** Invented fleet for the example screens. */
export const VESSELS: Vessel[] = NAMES.map((name, index) => {
  const position = (index * 37 + 18) % 100;
  return {
    id: index + 1,
    name: `MV ${name}`,
    imo: 9200000 + index * 7919,
    type: VESSEL_TYPES[index % 4],
    flag: FLAGS[(index * 3) % 4],
    gt: 3900 + ((index * 6173) % 52000),
    built: 2004 + ((index * 5) % 20),
    rating: 'ABCDE'[Math.floor(position / 20)],
    position,
    fuel: 820 + ((index * 389) % 2600),
    late: index % 6 === 2,
    status: STATUSES[index % 7],
  };
});
