/**
 * LÅTSASINNEHÅLL för Laget. Personerna är påhittade och frågorna saknar innehåll med flit:
 * riktiga frågor kommer från innehållstjänsten. Ersätts när det finns en server.
 */
import type {
  DuelQuestion,
  LeaderPackageOption,
  LeaderboardPeriod,
  SentPackage,
  Team,
} from '@/features/team/types';

export const mockTeam: Team = {
  id: 'lag-1',
  name: 'Exempellaget (låtsas)',
  members: [
    { id: 'm-ledare', name: 'Lagledare (låtsas)', role: 'leader' },
    { id: 'm-du', name: 'Jägare A', role: 'member', isMe: true },
    { id: 'm-b', name: 'Jägare B', role: 'member' },
    { id: 'm-c', name: 'Jägare C', role: 'member' },
    { id: 'm-d', name: 'Jägare D', role: 'member' },
  ],
};

export const mockPoints: Record<LeaderboardPeriod, Record<string, number>> = {
  week: { 'm-ledare': 90, 'm-du': 110, 'm-b': 140, 'm-c': 60, 'm-d': 30 },
  total: { 'm-ledare': 610, 'm-du': 480, 'm-b': 520, 'm-c': 120, 'm-d': 300 },
};

export const mockDuelQuestions: DuelQuestion[] = [1, 2, 3, 4, 5].map((n) => ({
  id: `lq-${n}`,
  text: `Låtsasfråga ${n}`,
  options: [
    { id: 'a', label: 'Alternativ A' },
    { id: 'b', label: 'Alternativ B' },
    { id: 'c', label: 'Alternativ C' },
  ],
  correctOptionId: 'a',
}));

/** Motståndarens poäng i duellen. */
export const mockOpponentScore = 3;

export const mockLeaderPackages: LeaderPackageOption[] = [
  { id: 'paket-1', title: 'Exempelpaket 1' },
  { id: 'paket-2', title: 'Exempelpaket 2' },
  { id: 'paket-3', title: 'Exempelpaket 3' },
];

export const mockSentPackages: SentPackage[] = [
  {
    id: 's-1',
    packageId: 'paket-1',
    title: 'Exempelpaket 1',
    message: 'Låtsasmeddelande.',
    date: '2026-11-14',
    recipients: 4,
  },
  {
    id: 's-2',
    packageId: 'paket-2',
    title: 'Exempelpaket 2',
    message: 'Låtsasmeddelande.',
    date: '2026-10-03',
    recipients: 3,
  },
];

export const mockInviteLink = 'https://example.com/lag/ABC123';
