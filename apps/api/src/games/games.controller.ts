import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { IsObject, IsOptional } from 'class-validator';
import { GAME_CATALOG } from '@sgm/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LobbyService } from '../lobby/lobby.service';

class EndGameDto {
  @IsOptional()
  @IsObject()
  results?: Record<string, unknown>;
}

@Controller('games')
@UseGuards(JwtAuthGuard)
export class GamesController {
  constructor(private readonly lobbies: LobbyService) {}

  @Get('catalog')
  catalog() {
    return GAME_CATALOG;
  }

  @Post('sessions/:sessionId/end')
  end(
    @Req() req: { user: { userId: string } },
    @Param('sessionId') sessionId: string,
    @Body() dto: EndGameDto,
  ) {
    return this.lobbies.endGame(req.user.userId, sessionId, dto.results);
  }
}
