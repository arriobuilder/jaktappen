export type MemberRole = 'leader' | 'member';

export interface Member {
  id: string;
  name: string;
  role: MemberRole;
  isMe?: boolean;
}

export interface Team {
  id: string;
  name: string;
  members: Member[];
}

export type LeaderboardPeriod = 'week' | 'total';

export interface LeaderboardEntry {
  rank: number;
  memberId: string;
  name: string;
  points: number;
  isMe: boolean;
}

export interface DuelQuestion {
  id: string;
  text: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
}

export interface Duel {
  id: string;
  opponentId: string;
  opponentName: string;
  questions: DuelQuestion[];
  /** Motståndarens resultat. Låtsas tills det finns en server. */
  opponentScore: number;
}

export interface DuelAnswerResult {
  correct: boolean;
}

export interface LeaderPackageOption {
  id: string;
  title: string;
}

export interface SentPackage {
  id: string;
  packageId: string;
  title: string;
  message: string;
  date: string;
  recipients: number;
}

export interface SendPackageInput {
  packageId: string;
  message: string;
  date: string;
}
