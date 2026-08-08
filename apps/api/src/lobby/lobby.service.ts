import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { GAME_CATALOG, GameId, LobbyPrivacy } from '@sgm/shared';
import { PrismaService } from '../prisma/prisma.service';
import { PresenceService } from '../presence/presence.service';
import { UsersService } from '../users/users.service';
import { RealtimeService } from '../realtime/realtime.service';

@Injectable()
export class LobbyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly presence: PresenceService,
    private readonly users: UsersService,
    private readonly realtime: RealtimeService,
  ) {}

  private async assertFriends(a: string, b: string) {
    const row = await this.prisma.friendship.findFirst({
      where: {
        status: 'accepted',
        OR: [
          { fromUserId: a, toUserId: b },
          { fromUserId: b, toUserId: a },
        ],
      },
    });
    if (!row) throw new ForbiddenException('Only friends can join this lobby');
  }

  async create(userId: string, privacy: LobbyPrivacy = 'open_friends') {
    const existing = await this.prisma.lobbyMember.findFirst({
      where: {
        userId,
        lobby: { status: { in: ['open', 'in_game'] } },
      },
      include: { lobby: true },
    });
    if (existing) {
      return this.getLobby(existing.lobbyId, userId);
    }

    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
    });

    const lobby = await this.prisma.lobby.create({
      data: {
        name: `${user.displayName}'s lobby`,
        privacy,
        hostId: userId,
        status: 'open',
        members: {
          create: { userId, role: 'host' },
        },
      },
    });

    this.presence.setLobby(userId, lobby.id);
    const full = await this.getLobby(lobby.id, userId);
    this.realtime.emitToUserFriends(userId, 'lobby.opened', full);
    return full;
  }

  async getLobby(lobbyId: string, viewerId?: string) {
    const lobby = await this.prisma.lobby.findUnique({
      where: { id: lobbyId },
      include: {
        members: { include: { user: true } },
        joinRequests: {
          where: { status: 'pending' },
          include: { user: true },
        },
        invites: {
          where: { status: 'pending' },
          include: { toUser: true },
        },
      },
    });
    if (!lobby) throw new NotFoundException('Lobby not found');

    return {
      id: lobby.id,
      name: lobby.name,
      privacy: lobby.privacy,
      hostId: lobby.hostId,
      selectedGameId: lobby.selectedGameId,
      status: lobby.status,
      createdAt: lobby.createdAt.toISOString(),
      members: lobby.members.map((m) => ({
        role: m.role,
        user: {
          ...this.users.toPublic(m.user),
          presence: this.presence.get(m.userId),
        },
      })),
      joinRequests:
        viewerId && viewerId === lobby.hostId
          ? lobby.joinRequests.map((r) => ({
              id: r.id,
              user: this.users.toPublic(r.user),
            }))
          : [],
      pendingInvites:
        viewerId && viewerId === lobby.hostId
          ? lobby.invites.map((i) => ({
              id: i.id,
              user: this.users.toPublic(i.toUser),
            }))
          : [],
      games: GAME_CATALOG,
      viewerId,
    };
  }

  async invite(hostId: string, lobbyId: string, username: string) {
    const lobby = await this.prisma.lobby.findUnique({ where: { id: lobbyId } });
    if (!lobby || lobby.hostId !== hostId) {
      throw new ForbiddenException('Only host can invite');
    }
    const toUser = await this.prisma.user.findUnique({
      where: { username: username.toLowerCase() },
    });
    if (!toUser) throw new NotFoundException('User not found');
    await this.assertFriends(hostId, toUser.id);

    const invite = await this.prisma.lobbyInvite.create({
      data: {
        lobbyId,
        fromUserId: hostId,
        toUserId: toUser.id,
        status: 'pending',
      },
    });

    this.realtime.emitToUser(toUser.id, 'lobby.invite', {
      inviteId: invite.id,
      lobbyId,
      fromUserId: hostId,
    });

    return invite;
  }

  async acceptInvite(userId: string, inviteId: string) {
    const invite = await this.prisma.lobbyInvite.findUnique({
      where: { id: inviteId },
    });
    if (!invite || invite.toUserId !== userId || invite.status !== 'pending') {
      throw new NotFoundException('Invite not found');
    }

    await this.prisma.lobbyInvite.update({
      where: { id: inviteId },
      data: { status: 'accepted' },
    });

    return this.addMember(invite.lobbyId, userId);
  }

  async myInvites(userId: string) {
    const invites = await this.prisma.lobbyInvite.findMany({
      where: { toUserId: userId, status: 'pending' },
      include: {
        lobby: true,
        fromUser: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return invites.map((i) => ({
      id: i.id,
      lobbyId: i.lobbyId,
      lobbyName: i.lobby.name,
      fromUser: this.users.toPublic(i.fromUser),
      createdAt: i.createdAt.toISOString(),
    }));
  }

  async requestJoin(userId: string, lobbyId: string) {
    const lobby = await this.prisma.lobby.findUnique({ where: { id: lobbyId } });
    if (!lobby || lobby.status === 'closed') {
      throw new NotFoundException('Lobby not found');
    }
    if (lobby.privacy !== 'open_friends') {
      throw new ForbiddenException('Lobby is private — wait for invite');
    }
    await this.assertFriends(userId, lobby.hostId);

    const req = await this.prisma.joinRequest.upsert({
      where: { lobbyId_userId: { lobbyId, userId } },
      create: { lobbyId, userId, status: 'pending' },
      update: { status: 'pending' },
    });

    this.realtime.emitToUser(lobby.hostId, 'lobby.join_request', {
      requestId: req.id,
      lobbyId,
      userId,
    });

    return req;
  }

  async acceptJoin(hostId: string, requestId: string) {
    const req = await this.prisma.joinRequest.findUnique({
      where: { id: requestId },
    });
    if (!req || req.status !== 'pending') {
      throw new NotFoundException('Request not found');
    }
    const lobby = await this.prisma.lobby.findUnique({
      where: { id: req.lobbyId },
    });
    if (!lobby || lobby.hostId !== hostId) {
      throw new ForbiddenException('Only host can accept');
    }

    await this.prisma.joinRequest.update({
      where: { id: requestId },
      data: { status: 'accepted' },
    });

    return this.addMember(req.lobbyId, req.userId);
  }

  private async addMember(lobbyId: string, userId: string) {
    await this.prisma.lobbyMember.upsert({
      where: { lobbyId_userId: { lobbyId, userId } },
      create: { lobbyId, userId, role: 'member' },
      update: {},
    });
    this.presence.setLobby(userId, lobbyId);
    const full = await this.getLobby(lobbyId, userId);
    this.realtime.emitToLobby(lobbyId, 'lobby.updated', full);
    return full;
  }

  async setPrivacy(hostId: string, lobbyId: string, privacy: LobbyPrivacy) {
    const lobby = await this.prisma.lobby.findUnique({ where: { id: lobbyId } });
    if (!lobby || lobby.hostId !== hostId) {
      throw new ForbiddenException('Only host can change privacy');
    }
    await this.prisma.lobby.update({
      where: { id: lobbyId },
      data: { privacy },
    });
    const full = await this.getLobby(lobbyId, hostId);
    this.realtime.emitToLobby(lobbyId, 'lobby.updated', full);
    return full;
  }

  async selectGame(hostId: string, lobbyId: string, gameId: GameId) {
    if (!GAME_CATALOG.some((g) => g.id === gameId)) {
      throw new BadRequestException('Unknown game');
    }
    const lobby = await this.prisma.lobby.findUnique({ where: { id: lobbyId } });
    if (!lobby || lobby.hostId !== hostId) {
      throw new ForbiddenException('Only host can select game');
    }
    await this.prisma.lobby.update({
      where: { id: lobbyId },
      data: { selectedGameId: gameId },
    });
    const full = await this.getLobby(lobbyId, hostId);
    this.realtime.emitToLobby(lobbyId, 'lobby.updated', full);
    return full;
  }

  async startGame(hostId: string, lobbyId: string) {
    const lobby = await this.getLobby(lobbyId, hostId);
    if (lobby.hostId !== hostId) {
      throw new ForbiddenException('Only host can start');
    }
    const gameId = lobby.selectedGameId as GameId | null;
    if (!gameId) throw new BadRequestException('Select a game first');
    const game = GAME_CATALOG.find((g) => g.id === gameId)!;
    if (lobby.members.length < game.minPlayers) {
      throw new BadRequestException(
        `Need at least ${game.minPlayers} players`,
      );
    }

    const session = await this.prisma.gameSession.create({
      data: {
        lobbyId,
        gameId,
        hostId,
        status: 'running',
        startedAt: new Date(),
      },
    });

    await this.prisma.lobby.update({
      where: { id: lobbyId },
      data: { status: 'in_game' },
    });

    const payload = {
      sessionId: session.id,
      gameId,
      lobbyId,
      players: lobby.members.map((m) => m.user),
      hostId,
    };
    this.realtime.emitToLobby(lobbyId, 'game.started', payload);
    return payload;
  }

  async endGame(
    userId: string,
    sessionId: string,
    results?: Record<string, unknown>,
  ) {
    const session = await this.prisma.gameSession.findUnique({
      where: { id: sessionId },
    });
    if (!session) throw new NotFoundException('Session not found');

    const member = await this.prisma.lobbyMember.findUnique({
      where: {
        lobbyId_userId: { lobbyId: session.lobbyId, userId },
      },
    });
    if (!member) throw new ForbiddenException();

    await this.prisma.gameSession.update({
      where: { id: sessionId },
      data: {
        status: 'finished',
        endedAt: new Date(),
        resultsJson: results ? JSON.stringify(results) : null,
      },
    });
    await this.prisma.lobby.update({
      where: { id: session.lobbyId },
      data: { status: 'open' },
    });

    const payload = { sessionId, lobbyId: session.lobbyId, results };
    this.realtime.emitToLobby(session.lobbyId, 'game.ended', payload);
    return payload;
  }

  async leave(userId: string, lobbyId: string) {
    const lobby = await this.prisma.lobby.findUnique({
      where: { id: lobbyId },
      include: { members: true },
    });
    if (!lobby) throw new NotFoundException();

    await this.prisma.lobbyMember.deleteMany({
      where: { lobbyId, userId },
    });
    this.presence.setLobby(userId, null);

    const remaining = lobby.members.filter((m) => m.userId !== userId);
    if (remaining.length === 0) {
      await this.prisma.lobby.update({
        where: { id: lobbyId },
        data: { status: 'closed' },
      });
      this.realtime.emitToLobby(lobbyId, 'lobby.closed', { lobbyId });
      return { closed: true };
    }

    if (lobby.hostId === userId) {
      const nextHost = remaining[0];
      await this.prisma.lobby.update({
        where: { id: lobbyId },
        data: { hostId: nextHost.userId },
      });
      await this.prisma.lobbyMember.update({
        where: {
          lobbyId_userId: { lobbyId, userId: nextHost.userId },
        },
        data: { role: 'host' },
      });
    }

    const full = await this.getLobby(lobbyId, remaining[0].userId);
    this.realtime.emitToLobby(lobbyId, 'lobby.updated', full);
    return full;
  }

  async friendsLobbies(userId: string) {
    const friends = await this.prisma.friendship.findMany({
      where: {
        status: 'accepted',
        OR: [{ fromUserId: userId }, { toUserId: userId }],
      },
    });
    const friendIds = friends.map((f) =>
      f.fromUserId === userId ? f.toUserId : f.fromUserId,
    );

    const openLobbies = await this.prisma.lobby.findMany({
      where: {
        status: { in: ['open', 'in_game'] },
        privacy: 'open_friends',
        hostId: { in: friendIds },
      },
      include: {
        host: true,
        members: true,
      },
    });

    return openLobbies.map((l) => ({
      id: l.id,
      name: l.name,
      host: this.users.toPublic(l.host),
      memberCount: l.members.length,
      selectedGameId: l.selectedGameId,
      status: l.status,
    }));
  }
}
