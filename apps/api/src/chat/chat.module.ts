import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { UsersModule } from '../users/users.module';
import { RealtimeModule } from '../realtime/realtime.module';

@Module({
  imports: [UsersModule, RealtimeModule],
  controllers: [ChatController],
})
export class ChatModule {}
