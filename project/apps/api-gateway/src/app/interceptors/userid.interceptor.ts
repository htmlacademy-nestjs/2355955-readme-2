import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { Request } from 'express';

type RequestWithUser = Request & {
  user?: {
    sub: string;
  };
};

@Injectable()
export class UseridInterceptor implements NestInterceptor {
  public intercept(context: ExecutionContext, next: CallHandler) {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const userId = request.user?.sub;

    if (!request.body) {
      request.body = {};
    }

    if (userId) {
      request.body.userId = userId;

      if (request.method === 'GET') {
        Object.defineProperty(request, 'query', {
          value: { ...request.query, userId },
          writable: true,
          configurable: true,
          enumerable: true,
        });
      }
    }

    return next.handle();
  }
}
