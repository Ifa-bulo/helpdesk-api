import { IsEnum, IsOptional, IsString, IsUUID, Length } from 'class-validator';
import type { TicketPriority, TicketStatus } from '../../common/interfaces/ticket.interface.js';

export class UpdateTicketDto {
  @IsOptional()
  @IsString()
  @Length(5, 120)
  subject?: string;

  @IsOptional()
  @IsString()
  @Length(10, 2000)
  description?: string;

  @IsOptional()
  @IsEnum(['open', 'in_progress', 'resolved', 'closed'])
  status?: TicketStatus;

  @IsOptional()
  @IsEnum(['low', 'medium', 'high', 'urgent'])
  priority?: TicketPriority;

  @IsOptional()
  @IsUUID()
  assignedAgentId?: string;
}
