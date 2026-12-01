/**
 * Låtsashändelser för Jaktkalender. Uppenbart påhittade, utan riktiga jakttider eller
 * datum med juridisk betydelse. Läggs ut i varje månad så att kalendern alltid har något att visa.
 */
export interface MockEventTemplate {
  key: string;
  day: number;
  title: string;
  /** "HH:MM" eller null för heldag. */
  start: string | null;
  end: string | null;
  place: string;
  description: string;
}

export const mockEventTemplates: MockEventTemplate[] = [
  {
    key: 'lagmote',
    day: 3,
    title: 'Exempelhändelse: lagmöte',
    start: '19:00',
    end: '20:30',
    place: 'Exempelstugan',
    description: 'Påhittat möte för att visa hur kalendern ser ut.',
  },
  {
    key: 'skyttedag',
    day: 12,
    title: 'Exempel: skyttedag',
    start: '09:00',
    end: '15:00',
    place: 'Exempelbanan',
    description: 'Påhittad övningsdag. Ingen riktig bana eller tid.',
  },
  {
    key: 'arbetsdag',
    day: 12,
    title: 'Exempel: arbetsdag vid tornen',
    start: '16:00',
    end: '18:00',
    place: 'Exempelskogen',
    description: 'Påhittad arbetsdag. Visar två händelser samma dag.',
  },
  {
    key: 'genomgang',
    day: 21,
    title: 'Exempel: genomgång av hundar',
    start: null,
    end: null,
    place: 'Exempelgården',
    description: 'Påhittad heldag för att visa hur heldagar ser ut.',
  },
];
