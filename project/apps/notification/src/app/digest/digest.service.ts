import {
  ConflictException,
  Inject,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { SchedulerRegistry } from '@nestjs/schedule';
import type { ConfigType } from '@nestjs/config';

import { notifyConfig } from '@project/core-notification-config';
import { EmailSubscriberRepository } from '../email-subscriber/email-subscriber.repository';
import { NewsletterPostRepository } from '../new-post/newsletter-post.repository';
import { MailService } from '../mail/mail.service';
import { DIGEST_INTERVAL_NAME } from './digest.constant';

@Injectable()
export class DigestService implements OnModuleInit {
  private readonly logger = new Logger(DigestService.name);
  private isRunning = false;

  constructor(
    private readonly schedulerRegistry: SchedulerRegistry,
    private readonly newsletterPostRepository: NewsletterPostRepository,
    private readonly emailSubscriberRepository: EmailSubscriberRepository,
    private readonly mailService: MailService,
    @Inject(notifyConfig.KEY)
    private readonly notifyOptions: ConfigType<typeof notifyConfig>,
  ) {}

  public onModuleInit() {
    const interval = setInterval(() => {
      void this.sendDigest().catch((error) => {
        if (error instanceof ConflictException) {
          return;
        }

        this.logger.error(
          'Scheduled digest failed',
          error instanceof Error ? error.stack : undefined,
        );
      });
    }, this.notifyOptions.digest.intervalMs);

    this.schedulerRegistry.addInterval(DIGEST_INTERVAL_NAME, interval);
    this.logger.log(
      `New posts digest scheduled every ${this.notifyOptions.digest.intervalMs} ms`,
    );
  }

  public async sendDigest() {
    if (this.isRunning) {
      throw new ConflictException('Digest is already running');
    }

    this.isRunning = true;

    try {
      const posts = await this.newsletterPostRepository.findUnsent();

      if (!posts.length) {
        return { sent: false, posts: 0, subscribers: 0 };
      }

      const subscribers = await this.emailSubscriberRepository.findAll();

      if (!subscribers.length) {
        this.logger.warn(
          'Skip digest: there are new posts, but no email subscribers',
        );
        return { sent: false, posts: posts.length, subscribers: 0 };
      }

      let failedCount = 0;

      for (const subscriber of subscribers) {
        try {
          await this.mailService.sendNewPostsDigest(subscriber, posts);
        } catch (error) {
          failedCount += 1;
          this.logger.error(
            `Failed to send digest to ${subscriber.email}`,
            error instanceof Error ? error.stack : undefined,
          );
        }
      }

      if (failedCount > 0) {
        this.logger.error(
          `Digest was not marked as sent: ${failedCount} of ${subscribers.length} emails failed`,
        );
        return {
          sent: false,
          posts: posts.length,
          subscribers: subscribers.length,
        };
      }

      const postIds = posts
        .map((post) => post.id)
        .filter((id): id is string => Boolean(id));

      await this.newsletterPostRepository.markAsSent(postIds);
      this.logger.log(
        `Digest sent: ${posts.length} posts to ${subscribers.length} subscribers`,
      );

      return {
        sent: true,
        posts: posts.length,
        subscribers: subscribers.length,
      };
    } finally {
      this.isRunning = false;
    }
  }
}
