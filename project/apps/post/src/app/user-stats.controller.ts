import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { PostService } from './post.service';
import { SubscriptionService } from './subscription/subscription.service';
import { UserStatsRdo } from './rdo/user-stats.rdo';

@ApiTags('users')
@Controller('users')
export class UserStatsController {
  constructor(
    private readonly postService: PostService,
    private readonly subscriptionService: SubscriptionService,
  ) {}

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User publication and subscriber counts',
    type: UserStatsRdo,
  })
  @Get(':userId/stats')
  public async getStats(@Param('userId') userId: string): Promise<UserStatsRdo> {
    const [postsCount, subscribersCount] = await Promise.all([
      this.postService.countPublishedByUserId(userId),
      this.subscriptionService.countSubscribers(userId),
    ]);

    return { postsCount, subscribersCount };
  }
}
