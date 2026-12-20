import { MailerService } from '@nestjs-modules/mailer';
import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';

import {
  EMAIL_ADD_SUBSCRIBER_SUBJECT,
  EMAIL_NEW_POSTS_SUBJECT,
} from './mail.constant';
import { NewsletterPost, Subscriber } from '@project/types';
import { notifyConfig } from '@project/core-notification-config';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  @Inject(notifyConfig.KEY)
  private readonly notifyConfig!: ConfigType<typeof notifyConfig>;

  public async sendNotifyNewSubscriber(subscriber: Subscriber) {
    await this.mailerService.sendMail({
      from: this.notifyConfig.mail.from,
      to: subscriber.email,
      subject: EMAIL_ADD_SUBSCRIBER_SUBJECT,
      template: './add-subscriber',
      context: {
        user: `${subscriber.firstname} ${subscriber.lastname}`,
        email: `${subscriber.email}`,
      },
    });
  }

  public async sendNewPostsDigest(
    subscriber: Subscriber,
    posts: NewsletterPost[],
  ) {
    await this.mailerService.sendMail({
      from: this.notifyConfig.mail.from,
      to: subscriber.email,
      subject: EMAIL_NEW_POSTS_SUBJECT,
      template: './new-posts',
      context: {
        user: `${subscriber.firstname} ${subscriber.lastname}`,
        posts: posts.map((post) => ({
          title: post.title,
        })),
      },
    });
  }
}
