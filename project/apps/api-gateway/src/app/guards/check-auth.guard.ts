import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import axios from 'axios';
import type { Request } from 'express';
import { ApplicationServiceURL } from '../app.config';

type RequestWithUser = Request & {
  user?: unknown;
};

@Injectable()
export class CheckAuthGuard implements CanActivate {
  constructor(private readonly httpService: HttpService) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const authorization = request.headers['authorization'];

    if (!authorization) {
      throw new UnauthorizedException();
    }

    try {
      const { data } = await this.httpService.axiosRef.post(
        `${ApplicationServiceURL.Users}/check`,
        {},
        {
          headers: {
            Authorization: authorization,
          },
        },
      );

      request['user'] = data;
      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        if (status === 401 || status === 403) {
          throw new UnauthorizedException();
        }
      }

      throw error;
    }
  }
}
