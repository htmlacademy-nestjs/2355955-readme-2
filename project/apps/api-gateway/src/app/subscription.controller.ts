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
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { ApplicationServiceURL } from './app.config';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UseridInterceptor } from './interceptors/userid.interceptor';
import { SubscriptionRdo } from './rdo/subscription.rdo';

@ApiTags('subscriptions')
@Controller('users/:authorId/subscribe')
@UseFilters(AxiosExceptionFilter)
export class SubscriptionController {
  constructor(private readonly httpService: HttpService) {}

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Subscribe to a user',
    description: 'Subscribes the authenticated user to the specified author.',
  })
  @ApiParam({
    name: 'authorId',
    description: 'Author user ID',
    example: '507f1f77bcf86cd799439011',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Successfully subscribed to the user.',
    type: SubscriptionRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot subscribe to yourself.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Already subscribed.',
  })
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

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Unsubscribe from a user',
    description:
      'Removes the authenticated user subscription to the specified author.',
  })
  @ApiParam({
    name: 'authorId',
    description: 'Author user ID',
    example: '507f1f77bcf86cd799439011',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Successfully unsubscribed from the user.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Subscription not found.',
  })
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
