import { Controller, Get } from '@nestjs/common';
import { MessagesService } from './messages.service.js';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Get()
  findAll() {
    return { success: true, data: this.messagesService.findAll() };
  }
}
