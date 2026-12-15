import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Ticket, TicketCategory, TicketPriority, TicketStatus, UserRole } from '../common/types';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { UsersService } from '../users/users.service';
import { NotificationsService } from '../notifications/notifications.service';
@Injectable()
export class TicketsService {
  private readonly tickets = new Map<string, Ticket>();
  constructor(private users: UsersService, private notifications: NotificationsService) {}
  create(dto: CreateTicketDto, customerId: string): Ticket {
    const now = new Date();
    const ticket: Ticket = {
      id: randomUUID(), ...dto, priority: dto.priority ?? TicketPriority.MEDIUM,
      status: TicketStatus.OPEN, customerId, createdAt: now, updatedAt: now,
    };
    this.tickets.set(ticket.id, ticket);
    void this.notifications.enqueue(customerId, 'Ticket created', `Your ticket "${ticket.title}" was created.`);
    return ticket;
  }
  findAll(actor: { id: string; role: UserRole }) {
    const all = [...this.tickets.values()];
    return actor.role === UserRole.CUSTOMER ? all.filter(t => t.customerId === actor.id) : all;
  }
  findOne(id: string, actor: { id: string; role: UserRole }): Ticket {
    const ticket = this.tickets.get(id);
    if (!ticket) throw new NotFoundException('Ticket not found');
    this.assertAccess(ticket, actor); return ticket;
  }
  update(id: string, dto: UpdateTicketDto, actor: { id: string; role: UserRole }) {
    const ticket = this.findOne(id, actor);
    if (actor.role === UserRole.CUSTOMER && (dto.status || dto.priority)) throw new ForbiddenException('Customers cannot change ticket status or priority');
    Object.assign(ticket, dto, { updatedAt: new Date() }); return ticket;
  }
  assign(id: string, agentId: string) {
    const ticket = this.getById(id);
    const agent = this.users.findById(agentId);
    if (!agent || ![UserRole.AGENT, UserRole.ADMIN].includes(agent.role)) throw new NotFoundException('Agent not found');
    ticket.assignedAgentId = agentId; ticket.status = TicketStatus.IN_PROGRESS; ticket.updatedAt = new Date();
    void this.notifications.enqueue(ticket.customerId, 'Ticket assigned', 'A support agent has been assigned to your ticket.');
    return ticket;
  }
  close(id: string, actor: { id: string; role: UserRole }) {
    const ticket = this.findOne(id, actor); ticket.status = TicketStatus.CLOSED; ticket.updatedAt = new Date(); return ticket;
  }
  remove(id: string, actor: { id: string; role: UserRole }) {
    const ticket = this.findOne(id, actor);
    if (actor.role !== UserRole.ADMIN && ticket.customerId !== actor.id) throw new ForbiddenException();
    this.tickets.delete(id); return { deleted: true };
  }
  getById(id: string) { const ticket = this.tickets.get(id); if (!ticket) throw new NotFoundException('Ticket not found'); return ticket; }
  assertAccess(ticket: Ticket, actor: { id: string; role: UserRole }) {
    if (actor.role === UserRole.ADMIN || actor.role === UserRole.AGENT || ticket.customerId === actor.id) return;
    throw new ForbiddenException('You do not have access to this ticket');
  }
}
