import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { Server, Socket } from 'socket.io';
import { PresenceService } from '../presence/presence.service';
import { RealtimeService } from './realtime.service';

@WebSocketGateway({
  cors: { origin: true, credentials: true },
})
export class RealtimeGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly jwt: JwtService,
    private readonly presence: PresenceService,
    private readonly realtime: RealtimeService,
  ) {}

  afterInit(server: Server) {
    this.realtime.attach(server);
  }

  async handleConnection(client: Socket) {
    try {
      const token =
        (client.handshake.auth?.token as string | undefined) ??
        (client.handshake.headers.authorization?.replace('Bearer ', '') as
          | string
          | undefined);
      if (!token) {
        client.disconnect();
        return;
      }
      const payload = await this.jwt.verifyAsync<{ sub: string }>(token, {
        secret: process.env.JWT_SECRET ?? 'sgm-dev-secret-change-me',
      });
      client.data.userId = payload.sub;
      client.join(`user:${payload.sub}`);
      this.presence.setOnline(payload.sub);
      this.server.emit('presence.updated', {
        userId: payload.sub,
        presence: this.presence.get(payload.sub),
      });
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId as string | undefined;
    if (!userId) return;
    this.presence.setOffline(userId);
    this.server.emit('presence.updated', {
      userId,
      presence: this.presence.get(userId),
    });
  }

  @SubscribeMessage('lobby.subscribe')
  subscribeLobby(
    @ConnectedSocket() client: Socket,
    @MessageBody() body: { lobbyId: string },
  ) {
    if (!body?.lobbyId) return;
    client.join(`lobby:${body.lobbyId}`);
    return { ok: true };
  }

  @SubscribeMessage('game.event')
  gameEvent(
    @ConnectedSocket() client: Socket,
    @MessageBody()
    body: { lobbyId: string; type: string; payload?: unknown },
  ) {
    const userId = client.data.userId as string;
    if (!body?.lobbyId || !body?.type) return;
    this.server.to(`lobby:${body.lobbyId}`).emit('game.event', {
      fromUserId: userId,
      type: body.type,
      payload: body.payload,
    });
  }
}
