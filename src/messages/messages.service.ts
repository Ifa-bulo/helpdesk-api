import { Injectable } from '@nestjs/common';
import type { Message } from '../common/interfaces/message.interface.js';

@Injectable()
export class MessagesService {
  /**
   * Temporary in-memory storage.
   * The message ID will be the Map key.
   */
  private readonly messages = new Map<string, Message>();
}
