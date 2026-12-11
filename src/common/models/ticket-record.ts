import type { Ticket, TicketPriority, TicketStatus } from '../interfaces/ticket.interface.js';

/**
 * A simple class example for TypeScript practice.
 * The application services currently store Ticket interface objects in Maps.
 */
export class TicketRecord implements Ticket {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public status: TicketStatus,
    public priority: TicketPriority,
    public customerId: string,
    public createdAt: Date,
    public updatedAt: Date,
    public assignedAgentId?: string,
  ) {}
}
