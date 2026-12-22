import { ForbiddenException } from '@nestjs/common';
import type { Request } from 'express';

export type RequestWithUser = Request & {
  user?: {
    sub: string;
  };
};

export function getCurrentUserId(request: RequestWithUser): string {
  const userId = request.user?.sub;

  if (!userId) {
    throw new ForbiddenException();
  }

  return userId;
}

export function assertOwner(
  resourceUserId: string,
  currentUserId: string,
  message: string,
): void {
  if (resourceUserId !== currentUserId) {
    throw new ForbiddenException(message);
  }
}
