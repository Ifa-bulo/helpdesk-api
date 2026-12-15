import { Module } from '@nestjs/common';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';
import { UsersModule } from '../users/users.module';
import { MessagesModule } from '../messages/messages.module';
import { AiModule } from '../ai/ai.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { AttachmentsModule } from '../attachments/attachments.module';
import { MessagesGateway } from '../messages/messages.gateway';
import { AuthModule } from '../auth/auth.module';
@Module({
  imports: [UsersModule, MessagesModule, AiModule, NotificationsModule, AttachmentsModule, AuthModule],
  controllers: [TicketsController], providers: [TicketsService, MessagesGateway], exports: [TicketsService],
})
export class TicketsModule {}
