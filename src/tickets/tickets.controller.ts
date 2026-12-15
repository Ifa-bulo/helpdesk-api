import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/types';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { MessagesService } from '../messages/messages.service';
import { CreateMessageDto } from '../messages/dto/create-message.dto';
import { AiService } from '../ai/ai.service';
import { AttachmentsService } from '../attachments/attachments.service';
import { UploadedFile, UseInterceptors,} from '@nestjs/common';
import {FileInterceptor } from '@nestjs/platform-express';
import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { memoryStorage } from 'multer';
@ApiTags('tickets') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(
    private tickets: TicketsService, private messages: MessagesService,
    private ai: AiService, private attachments: AttachmentsService,
    private config: ConfigService,
  ) {}
  @Post() create(@Body() dto: CreateTicketDto, @Req() req: any) { return this.tickets.create(dto, req.user.id); }
  @Get() findAll(@Req() req: any) { return this.tickets.findAll(req.user); }
  @Get(':id') findOne(@Param('id') id: string, @Req() req: any) { return this.tickets.findOne(id, req.user); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateTicketDto, @Req() req: any) { return this.tickets.update(id, dto, req.user); }
  @Delete(':id') remove(@Param('id') id: string, @Req() req: any) { return this.tickets.remove(id, req.user); }
  @Post(':id/assign') @Roles(UserRole.AGENT, UserRole.ADMIN)
  assign(@Param('id') id: string, @Body() dto: AssignTicketDto) { return this.tickets.assign(id, dto.agentId); }
  @Post(':id/close') close(@Param('id') id: string, @Req() req: any) { return this.tickets.close(id, req.user); }
  @Get(':id/messages') messagesForTicket(@Param('id') id: string, @Req() req: any) {
    this.tickets.findOne(id, req.user); return this.messages.findForTicket(id);
  }
  @Post(':id/messages') addMessage(@Param('id') id: string, @Body() body: CreateMessageDto, @Req() req: any) {
    this.tickets.findOne(id, req.user); return this.messages.create(id, req.user.id, body.content);
  }
  @Post(':id/classify') async classify(@Param('id') id: string, @Req() req: any) {
    const ticket = this.tickets.findOne(id, req.user);
    const result = await this.ai.classify(`${ticket.title}\n${ticket.description}`);
    return { ticketId: id, classification: result };
  }
  @Post(':id/attachments')
  @UseInterceptors(FileInterceptor('file', {
    storage: memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
  }))
  async upload(@Param('id') id: string, @UploadedFile() file: Express.Multer.File, @Req() req: any) {
    this.tickets.findOne(id, req.user);
    if (!file) throw new BadRequestException('A file is required');
    const maxMb = this.config.get<number>('MAX_FILE_SIZE_MB') || 5;
    if (file.size > maxMb * 1024 * 1024) throw new BadRequestException(`File exceeds ${maxMb}MB limit`);
    return this.attachments.save(id, req.user.id, file);
  }
  @Get(':id/attachments') attachmentsForTicket(@Param('id') id: string, @Req() req: any) {
    this.tickets.findOne(id, req.user); return this.attachments.findForTicket(id);
  }
}
