import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { PresenceService } from '../presence/presence.service';

@Injectable()
export class FriendsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
    private readonly presence: PresenceService,
  ) {}

  async list(userId: string) {
    const rows = await this.prisma.friendship.findMany({
      where: {
        OR: [{ fromUserId: userId }, { toUserId: userId }],
        status: { in: ['pending', 'accepted'] },
      },
      include: { fromUser: true, toUser: true },
      orderBy: { updatedAt: 'desc' },
    });

    return rows.map((row) => {
      const other = row.fromUserId === userId ? row.toUser : row.fromUser;
      const direction =
        row.status === 'accepted'
          ? 'mutual'
          : row.fromUserId === userId
            ? 'outgoing'
            : 'incoming';
      return {
        id: row.id,
        status: row.status,
        direction,
        user: {
          ...this.users.toPublic(other),
          presence: this.presence.get(other.id),
        },
      };
    });
  }

  async request(fromUserId: string, username: string) {
    const toUser = await this.prisma.user.findUnique({
      where: { username: username.toLowerCase() },
    });
    if (!toUser) throw new NotFoundException('User not found');
    if (toUser.id === fromUserId) {
      throw new BadRequestException('Cannot friend yourself');
    }

    const existing = await this.prisma.friendship.findFirst({
      where: {
        OR: [
          { fromUserId, toUserId: toUser.id },
          { fromUserId: toUser.id, toUserId: fromUserId },
        ],
      },
    });
    if (existing) {
      if (existing.status === 'accepted') {
        throw new ConflictException('Already friends');
      }
      if (existing.fromUserId === toUser.id && existing.status === 'pending') {
        return this.accept(fromUserId, existing.id);
      }
      throw new ConflictException('Request already exists');
    }

    return this.prisma.friendship.create({
      data: {
        fromUserId,
        toUserId: toUser.id,
        status: 'pending',
      },
    });
  }

  async accept(userId: string, friendshipId: string) {
    const row = await this.prisma.friendship.findUnique({
      where: { id: friendshipId },
    });
    if (!row || row.toUserId !== userId) {
      throw new NotFoundException('Request not found');
    }
    return this.prisma.friendship.update({
      where: { id: friendshipId },
      data: { status: 'accepted' },
    });
  }
}
