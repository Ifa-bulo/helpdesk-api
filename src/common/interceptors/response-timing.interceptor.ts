import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
@Injectable()
export class ResponseTimingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(ResponseTimingInterceptor.name);
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const start = Date.now();
    return next.handle().pipe(tap(() => this.logger.debug(`Request completed in ${Date.now() - start}ms`)));
  }
}
