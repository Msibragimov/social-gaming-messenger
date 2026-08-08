import { Module, forwardRef } from '@nestjs/common';
import { LobbyService } from './lobby.service';
import { LobbyController } from './lobby.controller';
import { UsersModule } from '../users/users.module';
import { RealtimeModule } from '../realtime/realtime.module';

@Module({
  imports: [UsersModule, forwardRef(() => RealtimeModule)],
  providers: [LobbyService],
  controllers: [LobbyController],
  exports: [LobbyService],
})
export class LobbyModule {}
