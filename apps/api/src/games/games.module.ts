import { Module } from '@nestjs/common';
import { GamesController } from './games.controller';
import { LobbyModule } from '../lobby/lobby.module';

@Module({
  imports: [LobbyModule],
  controllers: [GamesController],
})
export class GamesModule {}
