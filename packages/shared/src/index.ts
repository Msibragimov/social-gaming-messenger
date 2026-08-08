export type LobbyPrivacy = 'private' | 'open_friends';

export type FriendshipStatus = 'pending' | 'accepted' | 'blocked';

export type LobbyMemberRole = 'host' | 'member';

export type GameId = 'rps' | 'snake' | 'drawing';

export type GameSessionStatus = 'lobby' | 'running' | 'finished' | 'failed';

export interface PublicUser {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string | null;
  birthYear: number;
  createdAt: string;
}

export interface FriendEdge {
  id: string;
  user: PublicUser;
  status: FriendshipStatus;
  direction: 'incoming' | 'outgoing' | 'mutual';
}

export interface LobbySummary {
  id: string;
  name: string;
  privacy: LobbyPrivacy;
  hostId: string;
  memberIds: string[];
  selectedGameId?: GameId | null;
  status: 'open' | 'in_game' | 'closed';
  createdAt: string;
}

export interface GameDefinition {
  id: GameId;
  name: string;
  minPlayers: number;
  maxPlayers: number;
  entryPath: string;
}

export const GAME_CATALOG: GameDefinition[] = [
  {
    id: 'rps',
    name: 'Rock Paper Scissors',
    minPlayers: 2,
    maxPlayers: 2,
    entryPath: '/games/rps/index.html',
  },
  {
    id: 'snake',
    name: 'Snake Together',
    minPlayers: 2,
    maxPlayers: 4,
    entryPath: '/games/snake/index.html',
  },
  {
    id: 'drawing',
    name: 'Drawing Guess',
    minPlayers: 2,
    maxPlayers: 8,
    entryPath: '/games/drawing/index.html',
  },
];

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends AuthTokens {
  user: PublicUser;
}
