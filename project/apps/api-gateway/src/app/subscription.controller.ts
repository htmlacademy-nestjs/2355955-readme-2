import {
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import type { Request } from 'express';
import { ApplicationServiceURL } from './app.config';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UseridInterceptor } from './interceptors/userid.interceptor';

@Controller('users/:authorId/subscribe')
@UseFilters(AxiosExceptionFilter)
export class SubscriptionController {
  constructor(private readonly httpService: HttpService) {}

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Post()
  public async create(
    @Param('authorId') authorId: string,
    @Req() req: Request,
  ) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.PostUsers}/${authorId}/subscribe`,
      req.body,
    );
    return data;
  }

  @UseGuards(CheckAuthGuard)
  @UseInterceptors(UseridInterceptor)
  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  public async delete(
    @Param('authorId') authorId: string,
    @Req() req: Request,
  ) {
    await this.httpService.axiosRef.delete(
      `${ApplicationServiceURL.PostUsers}/${authorId}/subscribe`,
      {
        data: req.body,
      },
    );
  }
}
