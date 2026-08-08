import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { IsIn, IsOptional, IsString } from 'class-validator';
import { GameId, LobbyPrivacy } from '@sgm/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LobbyService } from './lobby.service';

class CreateLobbyDto {
  @IsOptional()
  @IsIn(['private', 'open_friends'])
  privacy?: LobbyPrivacy;
}

class InviteDto {
  @IsString()
  username!: string;
}

class PrivacyDto {
  @IsIn(['private', 'open_friends'])
  privacy!: LobbyPrivacy;
}

class SelectGameDto {
  @IsIn(['rps', 'snake', 'drawing'])
  gameId!: GameId;
}

@Controller('lobbies')
@UseGuards(JwtAuthGuard)
export class LobbyController {
  constructor(private readonly lobbies: LobbyService) {}

  @Post()
  create(
    @Req() req: { user: { userId: string } },
    @Body() dto: CreateLobbyDto,
  ) {
    return this.lobbies.create(req.user.userId, dto.privacy ?? 'open_friends');
  }

  @Get('friends-open')
  friendsOpen(@Req() req: { user: { userId: string } }) {
    return this.lobbies.friendsLobbies(req.user.userId);
  }

  @Get('invites')
  invites(@Req() req: { user: { userId: string } }) {
    return this.lobbies.myInvites(req.user.userId);
  }

  @Get(':id')
  get(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
  ) {
    return this.lobbies.getLobby(id, req.user.userId);
  }

  @Post(':id/invite')
  invite(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
    @Body() dto: InviteDto,
  ) {
    return this.lobbies.invite(req.user.userId, id, dto.username);
  }

  @Post('invites/:inviteId/accept')
  acceptInvite(
    @Req() req: { user: { userId: string } },
    @Param('inviteId') inviteId: string,
  ) {
    return this.lobbies.acceptInvite(req.user.userId, inviteId);
  }

  @Post(':id/join-request')
  joinRequest(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
  ) {
    return this.lobbies.requestJoin(req.user.userId, id);
  }

  @Post('join-requests/:requestId/accept')
  acceptJoin(
    @Req() req: { user: { userId: string } },
    @Param('requestId') requestId: string,
  ) {
    return this.lobbies.acceptJoin(req.user.userId, requestId);
  }

  @Post(':id/privacy')
  privacy(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
    @Body() dto: PrivacyDto,
  ) {
    return this.lobbies.setPrivacy(req.user.userId, id, dto.privacy);
  }

  @Post(':id/select-game')
  selectGame(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
    @Body() dto: SelectGameDto,
  ) {
    return this.lobbies.selectGame(req.user.userId, id, dto.gameId);
  }

  @Post(':id/start')
  start(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
  ) {
    return this.lobbies.startGame(req.user.userId, id);
  }

  @Post(':id/leave')
  leave(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
  ) {
    return this.lobbies.leave(req.user.userId, id);
  }
}
