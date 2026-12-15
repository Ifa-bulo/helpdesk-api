import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { TicketAttachment } from '../common/types';
@Injectable()
export class AttachmentsService {
  private readonly metadata = new Map<string, TicketAttachment[]>();
  private readonly processedBuffers = new Map<string, Buffer>();
  async save(ticketId: string, uploaderId: string, file: Express.Multer.File) {
    const detected = this.detectMime(file.buffer);
    if (!detected) throw new BadRequestException('Unsupported file content. Allowed: JPEG, PNG, PDF');
    let processed = false;
    let buffer = file.buffer;
    if (detected.startsWith('image/')) {
      try { buffer = await sharp(file.buffer).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82 }).toBuffer(); processed = true; }
      catch { throw new BadRequestException('Image could not be processed'); }
    }
    const item: TicketAttachment = {
      id: randomUUID(), ticketId, uploaderId, originalName: file.originalname.replace(/[^\w.-]/g, '_'),
      mimeType: detected.startsWith('image/') ? 'image/jpeg' : detected,
      size: buffer.length, processed, createdAt: new Date(),
    };
    const list = this.metadata.get(ticketId) ?? [];
    list.push(item); this.metadata.set(ticketId, list); this.processedBuffers.set(item.id, buffer);
    return item;
  }
  findForTicket(ticketId: string) { return this.metadata.get(ticketId) ?? []; }
  private detectMime(buffer: Buffer): string | null {
    if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
    if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'image/png';
    if (buffer.length >= 5 && buffer.subarray(0, 5).toString() === '%PDF-') return 'application/pdf';
    return null;
  }
}
