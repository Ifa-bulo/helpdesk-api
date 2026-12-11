import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { TicketsModule } from './tickets/tickets.module.js';
import { MessagesModule } from './messages/messages.module.js';

@Module({
  imports: [UsersModule, TicketsModule, MessagesModule],
})
export class AppModule {}
