import { Injectable } from '@nestjs/common';
import type { Message } from '../common/interfaces/message.interface.js';

@Injectable()
export class MessagesService {
  private readonly messages = new Map<string, Message[]>();

  findAll(): Message[] {
    return [...this.messages.values()].flat();
  }
}
