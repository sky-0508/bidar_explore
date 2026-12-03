import { TALUKAS } from './talukas';
import { TOURISM_PLACES } from './tourismPlaces';
import { HOSPITALITY_PLACES } from './hospitalityPlaces';
import { HOSPITALS_DATA } from './hospitalsData';
import { BidarPlace, TalukaId } from '../types';

export { TALUKAS, TOURISM_PLACES, HOSPITALITY_PLACES, HOSPITALS_DATA };

export const ALL_PLACES: BidarPlace[] = [
  ...TOURISM_PLACES,
  ...HOSPITALITY_PLACES,
  ...HOSPITALS_DATA
];

export function getTalukaName(id: TalukaId): string {
  return TALUKAS.find((t) => t.id === id)?.name ?? id;
}

export function getTalukaCounts(id: TalukaId) {
  const inTaluka = ALL_PLACES.filter((p) => p.taluka === id);
  return {
    tourism: inTaluka.filter((p) => p.section === 'tourism').length,
    hospitality: inTaluka.filter((p) => p.section === 'hospitality').length,
    hospitals: inTaluka.filter((p) => p.section === 'hospitals').length,
    total: inTaluka.length
  };
}
