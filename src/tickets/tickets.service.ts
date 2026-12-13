import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Ticket } from '../common/interfaces/ticket.interface.js';
import { UsersService } from '../users/users.service.js';
import type { CreateTicketDto } from './dto/create-ticket.dto.js';
import type { UpdateTicketDto } from './dto/update-ticket.dto.js';
import type { TicketQueryDto } from './dto/ticket-query.dto.js';

@Injectable()
export class TicketsService {
  private readonly tickets = new Map<string, Ticket>();

  constructor(private readonly usersService: UsersService) {}

  create(dto: CreateTicketDto): Ticket {
    const customer = this.usersService.findOne(dto.customerId);
    if (customer.role !== 'customer') {
      throw new BadRequestException('customerId must belong to a customer');
    }

    if (dto.assignedAgentId) {
      this.assertAgent(dto.assignedAgentId);
    }

    const now = new Date().toISOString();
    const ticket: Ticket = {
      id: randomUUID(),
      subject: dto.subject,
      description: dto.description,
      customerId: dto.customerId,
      status: 'open',
      priority: dto.priority ?? 'medium',
      ...(dto.assignedAgentId ? { assignedAgentId: dto.assignedAgentId } : {}),
      createdAt: now,
      updatedAt: now,
    };
    this.tickets.set(ticket.id, ticket);
    return ticket;
  }

  findAll(filters: TicketQueryDto): Ticket[] {
    const search = filters.search?.toLocaleLowerCase();
    return [...this.tickets.values()].filter((ticket) => {
      if (filters.status && ticket.status !== filters.status) return false;
      if (filters.priority && ticket.priority !== filters.priority) return false;
      if (filters.customerId && ticket.customerId !== filters.customerId) return false;
      if (filters.assignedAgentId && ticket.assignedAgentId !== filters.assignedAgentId) return false;
      if (search && !`${ticket.subject} ${ticket.description}`.toLocaleLowerCase().includes(search)) return false;
      return true;
    });
  }

  findOne(id: string): Ticket {
    const ticket = this.tickets.get(id);
    if (!ticket) throw new NotFoundException(`Ticket with ID "${id}" was not found`);
    return ticket;
  }

  update(id: string, dto: UpdateTicketDto): Ticket {
    const existing = this.findOne(id);
    if (dto.assignedAgentId) this.assertAgent(dto.assignedAgentId);

    const updated: Ticket = {
      ...existing,
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    this.tickets.set(id, updated);
    return updated;
  }

  remove(id: string): void {
    this.findOne(id);
    this.tickets.delete(id);
  }

  private assertAgent(userId: string): void {
    const user = this.usersService.findOne(userId);
    if (user.role !== 'agent' && user.role !== 'admin') {
      throw new BadRequestException('assignedAgentId must belong to an agent or admin');
    }
  }
}
