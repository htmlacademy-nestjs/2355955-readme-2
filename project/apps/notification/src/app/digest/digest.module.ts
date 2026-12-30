import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

import { EmailSubscriberModule } from '../email-subscriber/email-subscriber.module';
import { NewPostModule } from '../new-post/new-post.module';
import { MailModule } from '../mail/mail.module';
import { DigestController } from './digest.controller';
import { DigestService } from './digest.service';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    EmailSubscriberModule,
    NewPostModule,
    MailModule,
  ],
  controllers: [DigestController],
  providers: [DigestService],
})
export class DigestModule {}
