import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { RealtimeService } from '../realtime/realtime.service';

class SendMessageDto {
  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  body!: string;

  @IsOptional()
  @IsString()
  lobbyId?: string;

  @IsOptional()
  @IsString()
  dmPeerId?: string;
}

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
    private readonly realtime: RealtimeService,
  ) {}

  @Post()
  async send(
    @Req() req: { user: { userId: string } },
    @Body() dto: SendMessageDto,
  ) {
    if (!dto.lobbyId && !dto.dmPeerId) {
      return { error: 'lobbyId or dmPeerId required' };
    }
    const message = await this.prisma.message.create({
      data: {
        senderId: req.user.userId,
        lobbyId: dto.lobbyId,
        dmPeerId: dto.dmPeerId,
        body: dto.body.trim(),
      },
      include: { sender: true },
    });

    const payload = {
      id: message.id,
      body: message.body,
      lobbyId: message.lobbyId,
      dmPeerId: message.dmPeerId,
      createdAt: message.createdAt.toISOString(),
      sender: this.users.toPublic(message.sender),
    };

    if (message.lobbyId) {
      this.realtime.emitToLobby(message.lobbyId, 'chat.message', payload);
    } else if (message.dmPeerId) {
      this.realtime.emitToUser(message.dmPeerId, 'chat.message', payload);
      this.realtime.emitToUser(req.user.userId, 'chat.message', payload);
    }

    return payload;
  }

  @Get('lobby/:lobbyId')
  async lobbyHistory(@Param('lobbyId') lobbyId: string) {
    const rows = await this.prisma.message.findMany({
      where: { lobbyId },
      include: { sender: true },
      orderBy: { createdAt: 'asc' },
      take: 100,
    });
    return rows.map((m) => ({
      id: m.id,
      body: m.body,
      createdAt: m.createdAt.toISOString(),
      sender: this.users.toPublic(m.sender),
    }));
  }

  @Get('dm')
  async dmHistory(
    @Req() req: { user: { userId: string } },
    @Query('peerId') peerId: string,
  ) {
    const me = req.user.userId;
    const rows = await this.prisma.message.findMany({
      where: {
        OR: [
          { senderId: me, dmPeerId: peerId },
          { senderId: peerId, dmPeerId: me },
        ],
      },
      include: { sender: true },
      orderBy: { createdAt: 'asc' },
      take: 100,
    });
    return rows.map((m) => ({
      id: m.id,
      body: m.body,
      createdAt: m.createdAt.toISOString(),
      sender: this.users.toPublic(m.sender),
    }));
  }
}
