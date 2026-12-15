import { IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { TicketCategory, TicketPriority } from '../../common/types';
export class CreateTicketDto {
  @IsString() @MinLength(5) @MaxLength(120) title!: string;
  @IsString() @MinLength(10) @MaxLength(5000) description!: string;
  @IsEnum(TicketCategory) category!: TicketCategory;
  @IsOptional() @IsEnum(TicketPriority) priority?: TicketPriority;
}
