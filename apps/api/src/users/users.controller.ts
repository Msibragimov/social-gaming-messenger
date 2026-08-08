import { Controller, Get, NotFoundException, Param, Query, Req, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PresenceService } from '../presence/presence.service';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
    private readonly presence: PresenceService,
  ) {}

  @Get('me')
  async me(@Req() req: { user: { userId: string } }) {
    const user = await this.prisma.user.findUnique({
      where: { id: req.user.userId },
    });
    if (!user) throw new NotFoundException();
    return {
      user: this.users.toPublic(user),
      presence: this.presence.get(user.id),
    };
  }

  @Get('search')
  async search(@Query('q') q = '') {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    const users = await this.prisma.user.findMany({
      where: {
        OR: [
          { username: { contains: query } },
          { displayName: { contains: query } },
        ],
      },
      take: 20,
    });
    return users.map((u) => ({
      ...this.users.toPublic(u),
      presence: this.presence.get(u.id),
    }));
  }

  @Get(':username')
  async byUsername(@Param('username') username: string) {
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (!user) throw new NotFoundException('User not found');
    return {
      user: this.users.toPublic(user),
      presence: this.presence.get(user.id),
    };
  }
}
