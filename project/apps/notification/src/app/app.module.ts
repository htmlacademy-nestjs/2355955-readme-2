import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  NotifyConfigModule,
  getMongooseOptions,
} from '@project/core-notification-config';

import { EmailSubscriberModule } from './email-subscriber/email-subscriber.module';
import { NewPostModule } from './new-post/new-post.module';
import { DigestModule } from './digest/digest.module';

@Module({
  imports: [
    MongooseModule.forRootAsync(getMongooseOptions()),
    NotifyConfigModule,
    EmailSubscriberModule,
    NewPostModule,
    DigestModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
