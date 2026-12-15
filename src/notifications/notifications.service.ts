import { Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { UserNotification } from '../common/types';
@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly notifications = new Map<string, UserNotification[]>();
  private queue: Array<() => Promise<void>> = [];
  private processing = false;
  async enqueue(userId: string, title: string, body: string) {
    this.queue.push(async () => {
      const item: UserNotification = { id: randomUUID(), userId, title, body, read: false, createdAt: new Date() };
      const list = this.notifications.get(userId) ?? [];
      list.push(item); this.notifications.set(userId, list);
      // Development email adapter: replace with a provider such as SMTP/Resend in a real deployment.
      this.logger.log(`Email notification queued for ${userId}: ${title}`);
    });
    void this.processQueue();
  }
  private async processQueue() {
    if (this.processing) return;
    this.processing = true;
    try {
      while (this.queue.length) {
        const job = this.queue.shift();
        if (job) await job();
      }
    } catch (error) { this.logger.error('Notification job failed', error instanceof Error ? error.stack : String(error)); }
    finally { this.processing = false; }
  }
  findForUser(userId: string) { return this.notifications.get(userId) ?? []; }
}
