import { Injectable } from '@nestjs/common';
import { Server } from 'socket.io';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RealtimeService {
  private server?: Server;

  constructor(private readonly prisma: PrismaService) {}

  attach(server: Server) {
    this.server = server;
  }

  emitToUser(userId: string, event: string, payload: unknown) {
    this.server?.to(`user:${userId}`).emit(event, payload);
  }

  emitToLobby(lobbyId: string, event: string, payload: unknown) {
    this.server?.to(`lobby:${lobbyId}`).emit(event, payload);
  }

  async emitToUserFriends(userId: string, event: string, payload: unknown) {
    const friends = await this.prisma.friendship.findMany({
      where: {
        status: 'accepted',
        OR: [{ fromUserId: userId }, { toUserId: userId }],
      },
    });
    for (const f of friends) {
      const other = f.fromUserId === userId ? f.toUserId : f.fromUserId;
      this.emitToUser(other, event, payload);
    }
  }
}
