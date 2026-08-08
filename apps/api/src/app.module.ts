import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { FriendsModule } from './friends/friends.module';
import { LobbyModule } from './lobby/lobby.module';
import { ChatModule } from './chat/chat.module';
import { GamesModule } from './games/games.module';
import { RealtimeModule } from './realtime/realtime.module';
import { PrismaModule } from './prisma/prisma.module';
import { PresenceModule } from './presence/presence.module';
import { ModerationModule } from './moderation/moderation.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    PrismaModule,
    PresenceModule,
    AuthModule,
    UsersModule,
    FriendsModule,
    LobbyModule,
    ChatModule,
    GamesModule,
    RealtimeModule,
    ModerationModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
