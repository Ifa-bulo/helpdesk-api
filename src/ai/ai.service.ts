import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TicketCategory, TicketPriority } from '../common/types';
@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  constructor(private config: ConfigService) {}
  async classify(text: string): Promise<{ category: TicketCategory; priority: TicketPriority; source: string }> {
    const url = this.config.get<string>('AI_API_URL');
    if (url) {
      const controller = new AbortController();
      const timeout = Number(this.config.get('AI_TIMEOUT_MS') || 5000);
      const timer = setTimeout(() => controller.abort(), timeout);
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            ...(this.config.get<string>('AI_API_KEY') ? { authorization: `Bearer ${this.config.get<string>('AI_API_KEY')}` } : {}),
          },
          body: JSON.stringify({ text }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`AI provider returned ${response.status}`);
        const data = await response.json() as { category?: string; priority?: string };
        return {
          category: Object.values(TicketCategory).includes(data.category as TicketCategory) ? data.category as TicketCategory : TicketCategory.GENERAL,
          priority: Object.values(TicketPriority).includes(data.priority as TicketPriority) ? data.priority as TicketPriority : TicketPriority.MEDIUM,
          source: 'external-ai',
        };
      } catch (error) {
        this.logger.warn(`AI provider unavailable; using fallback: ${error instanceof Error ? error.message : String(error)}`);
      } finally { clearTimeout(timer); }
    }
    const normalized = text.toLowerCase();
    const category = normalized.match(/bill|payment|refund|charge/) ? TicketCategory.BILLING
      : normalized.match(/password|login|account|sign in/) ? TicketCategory.ACCOUNT
      : normalized.match(/error|bug|crash|technical|not working/) ? TicketCategory.TECHNICAL
      : TicketCategory.GENERAL;
    const priority = normalized.match(/urgent|immediately|critical|cannot work/) ? TicketPriority.HIGH : TicketPriority.MEDIUM;
    return { category, priority, source: 'local-fallback' };
  }
}
