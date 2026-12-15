import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { TicketMessage } from '../common/types';
@Injectable()
export class MessagesService {
  private readonly messages = new Map<string, TicketMessage[]>();
  create(ticketId: string, senderId: string, content: string) {
    if (typeof content !== 'string' || content.trim().length < 1 || content.length > 3000) throw new Error('Message must contain 1-3000 characters');
    const message: TicketMessage = { id: randomUUID(), ticketId, senderId, content: content.trim(), createdAt: new Date() };
    const current = this.messages.get(ticketId) ?? [];
    current.push(message); this.messages.set(ticketId, current); return message;
  }
  findForTicket(ticketId: string) { return this.messages.get(ticketId) ?? []; }
}
