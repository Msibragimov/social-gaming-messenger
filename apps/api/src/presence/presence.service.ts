import { Injectable } from '@nestjs/common';

export type PresenceState = {
  online: boolean;
  lobbyId?: string | null;
  lastSeen: number;
};

@Injectable()
export class PresenceService {
  private readonly byUser = new Map<string, PresenceState>();

  setOnline(userId: string) {
    const prev = this.byUser.get(userId);
    this.byUser.set(userId, {
      online: true,
      lobbyId: prev?.lobbyId ?? null,
      lastSeen: Date.now(),
    });
  }

  setOffline(userId: string) {
    const prev = this.byUser.get(userId);
    this.byUser.set(userId, {
      online: false,
      lobbyId: prev?.lobbyId ?? null,
      lastSeen: Date.now(),
    });
  }

  setLobby(userId: string, lobbyId: string | null) {
    const prev = this.byUser.get(userId) ?? {
      online: true,
      lastSeen: Date.now(),
    };
    this.byUser.set(userId, {
      ...prev,
      online: true,
      lobbyId,
      lastSeen: Date.now(),
    });
  }

  get(userId: string): PresenceState {
    return (
      this.byUser.get(userId) ?? {
        online: false,
        lobbyId: null,
        lastSeen: 0,
      }
    );
  }

  getMany(userIds: string[]) {
    return Object.fromEntries(userIds.map((id) => [id, this.get(id)]));
  }
}
