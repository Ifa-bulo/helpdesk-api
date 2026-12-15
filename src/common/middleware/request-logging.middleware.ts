import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { NextFunction, Request, Response } from 'express';
@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(RequestLoggingMiddleware.name);
  use(req: Request & { requestId?: string }, res: Response, next: NextFunction) {
    req.requestId = randomUUID();
    res.setHeader('x-request-id', req.requestId);
    const start = Date.now();
    res.on('finish', () => this.logger.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms [${req.requestId}]`));
    next();
  }
}
