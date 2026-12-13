import { IsEnum, IsOptional, IsString, IsUUID, Length } from 'class-validator';
import type { TicketPriority } from '../../common/interfaces/ticket.interface.js';

export class CreateTicketDto {
  @IsString()
  @Length(5, 120)
  subject!: string;

  @IsString()
  @Length(10, 2000)
  description!: string;

  @IsUUID()
  customerId!: string;

  @IsOptional()
  @IsEnum(['low', 'medium', 'high', 'urgent'])
  priority?: TicketPriority;

  @IsOptional()
  @IsUUID()
  assignedAgentId?: string;
}
