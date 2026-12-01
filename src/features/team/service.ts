/**
 * Datalagret för Laget. Skärmarna frågar bara den här, så att låtsasdatan kan bytas mot en
 * server utan att skärmarna skrivs om. Allt är asynkront av samma skäl.
 */
import {
  mockDuelQuestions,
  mockInviteLink,
  mockLeaderPackages,
  mockOpponentScore,
  mockPoints,
  mockSentPackages,
  mockTeam,
} from '@/mock/team';

import type {
  Duel,
  DuelAnswerResult,
  LeaderPackageOption,
  LeaderboardEntry,
  LeaderboardPeriod,
  SendPackageInput,
  SentPackage,
  Team,
} from './types';

export interface TeamService {
  getMyTeam(): Promise<Team>;
  getLeaderboard(period: LeaderboardPeriod): Promise<LeaderboardEntry[]>;
  getDuels(): Promise<Duel[]>;
  startDuel(opponentId: string): Promise<Duel>;
  submitDuelAnswer(duelId: string, questionId: string, optionId: string): Promise<DuelAnswerResult>;
  getLeaderPackages(): Promise<{ options: LeaderPackageOption[]; sent: SentPackage[] }>;
  sendPackage(input: SendPackageInput): Promise<SentPackage>;
  getInviteLink(): Promise<string>;
}

const duels = new Map<string, Duel>();
const sent: SentPackage[] = [...mockSentPackages];
let counter = 0;

export const mockTeamService: TeamService = {
  async getMyTeam() {
    return mockTeam;
  },
  async getLeaderboard(period) {
    const points = mockPoints[period];
    return mockTeam.members
      .map((m) => ({ memberId: m.id, name: m.name, points: points[m.id] ?? 0, isMe: !!m.isMe }))
      .sort((a, b) => b.points - a.points)
      .map((e, i) => ({ ...e, rank: i + 1 }));
  },
  async getDuels() {
    return [...duels.values()];
  },
  async startDuel(opponentId) {
    const opponent = mockTeam.members.find((m) => m.id === opponentId);
    if (!opponent) throw new Error(`Okänd motståndare: ${opponentId}`);
    const duel: Duel = {
      id: `duell-${++counter}`,
      opponentId,
      opponentName: opponent.name,
      questions: mockDuelQuestions,
      opponentScore: mockOpponentScore,
    };
    duels.set(duel.id, duel);
    return duel;
  },
  async submitDuelAnswer(duelId, questionId, optionId) {
    const q = duels.get(duelId)?.questions.find((x) => x.id === questionId);
    return { correct: !!q && q.correctOptionId === optionId };
  },
  async getLeaderPackages() {
    return { options: mockLeaderPackages, sent: [...sent] };
  },
  async sendPackage(input) {
    const option = mockLeaderPackages.find((p) => p.id === input.packageId);
    const item: SentPackage = {
      id: `s-ny-${++counter}`,
      packageId: input.packageId,
      title: option?.title ?? input.packageId,
      message: input.message,
      date: input.date,
      recipients: mockTeam.members.length - 1,
    };
    sent.unshift(item);
    return item;
  },
  async getInviteLink() {
    return mockInviteLink;
  },
};

/** Aktiv tjänst. Byts här när en server finns. */
export const teamService: TeamService = mockTeamService;
