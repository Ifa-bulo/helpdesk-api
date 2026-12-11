import { Injectable } from '@nestjs/common';
import type { Ticket } from '../common/interfaces/ticket.interface.js';

@Injectable()
export class TicketsService {
  /**
   * Temporary in-memory storage.
   * The ticket ID will be the Map key.
   */
  private readonly tickets = new Map<string, Ticket>();
}
