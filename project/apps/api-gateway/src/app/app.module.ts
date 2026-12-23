import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { HttpModule } from '@nestjs/axios';
import { HTTP_CLIENT_MAX_REDIRECTS, HTTP_CLIENT_TIMEOUT } from './app.config';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { UsersController } from './users.controller';
import { PostController } from './post.controller';
import { CommentController } from './comment.controller';
import { LikeController } from './like.controller';
import { SubscriptionController } from './subscription.controller';
import { DigestController } from './digest.controller';
import { UseridInterceptor } from './interceptors/userid.interceptor';
import { AggregationService } from './aggregation.service';

@Module({
  imports: [
    HttpModule.register({
      timeout: HTTP_CLIENT_TIMEOUT,
      maxRedirects: HTTP_CLIENT_MAX_REDIRECTS,
    }),
  ],
  controllers: [
    UsersController,
    PostController,
    CommentController,
    LikeController,
    SubscriptionController,
    DigestController,
  ],
  providers: [AppService, CheckAuthGuard, UseridInterceptor, AggregationService],
})
export class AppModule {}
