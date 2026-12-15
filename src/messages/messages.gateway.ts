import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer, OnGatewayConnection } from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { TicketsService } from '../tickets/tickets.service';
import { MessagesService } from './messages.service';
@WebSocketGateway({ cors: { origin: process.env.CORS_ORIGIN || 'http://localhost:3000' } })
export class MessagesGateway implements OnGatewayConnection {
  @WebSocketServer() server!: Server;
  private readonly logger = new Logger(MessagesGateway.name);
  constructor(private jwt: JwtService, private users: UsersService, private tickets: TicketsService, private messages: MessagesService) {}
  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth?.token as string;
      if (!token) throw new Error('Missing token');
      const payload = await this.jwt.verifyAsync<{ sub: string }>(token);
      const user = this.users.findById(payload.sub);
      if (!user) throw new Error('Unknown user');
      client.data.user = { id: user.id, role: user.role };
    } catch { client.disconnect(true); }
  }
  @SubscribeMessage('joinTicket')
  joinTicket(@ConnectedSocket() client: Socket, @MessageBody() body: { ticketId: string }) {
    this.tickets.findOne(body.ticketId, client.data.user);
    client.join(`ticket:${body.ticketId}`);
    return { event: 'joined', data: { ticketId: body.ticketId } };
  }
  @SubscribeMessage('sendMessage')
  sendMessage(@ConnectedSocket() client: Socket, @MessageBody() body: { ticketId: string; content: string }) {
    this.tickets.findOne(body.ticketId, client.data.user);
    const message = this.messages.create(body.ticketId, client.data.user.id, body.content);
    this.server.to(`ticket:${body.ticketId}`).emit('newMessage', message);
    return message;
  }
}
