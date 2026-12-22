import { Module } from '@nestjs/common';
import { PostController } from './post.controller';
import { UserStatsController } from './user-stats.controller';
import { PostService } from './post.service';
import { PostRepository } from './post.repository';
import { PrismaClientModule } from '@project/post-models';
import { LikeModule } from './post-like/like.module';
import { CommentModule } from './post-comment/comment.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { NotifyModule } from './notification/notify.module';

@Module({
  imports: [
    PrismaClientModule,
    CommentModule,
    LikeModule,
    SubscriptionModule,
    NotifyModule,
  ],
  controllers: [PostController, UserStatsController],
  providers: [PostService, PostRepository],
})
export class PostModule {}
