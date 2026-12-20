import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { SubscriptionService } from './subscription.service';
import { SubscriptionRdo } from './rdo/subscription.rdo';

@ApiTags('subscriptions')
@Controller('users/:authorId/subscribe')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Successfully subscribed to the user.',
    type: SubscriptionRdo,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot subscribe to yourself',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Already subscribed',
  })
  @Post()
  public async create(
    @Param('authorId') authorId: string,
    @Body() body: { userId?: string },
  ) {
    const subscription = await this.subscriptionService.subscribe(
      authorId,
      body?.userId,
    );
    return this.subscriptionService.toRdo(subscription);
  }

  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Successfully unsubscribed from the user.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Subscription not found',
  })
  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  public async delete(
    @Param('authorId') authorId: string,
    @Body() body: { userId?: string },
  ) {
    await this.subscriptionService.unsubscribe(authorId, body?.userId);
  }
}
