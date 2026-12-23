import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { fillDto } from '@project/helpers';
import { STUB_USER_ID } from '../post.constant';
import { SubscriptionRepository } from './subscription.repository';
import { SubscriptionEntity } from './subscription.entity';
import { SubscriptionRdo } from './rdo/subscription.rdo';
import {
  CANNOT_SUBSCRIBE_TO_YOURSELF,
  SUBSCRIPTION_ALREADY_EXISTS,
  SUBSCRIPTION_NOT_FOUND,
} from './subscription.constant';

@Injectable()
export class SubscriptionService {
  constructor(
    private readonly subscriptionRepository: SubscriptionRepository,
  ) {}

  public async subscribe(
    authorId: string,
    subscriberId: string = STUB_USER_ID,
  ): Promise<SubscriptionEntity> {
    if (authorId === subscriberId) {
      throw new BadRequestException(CANNOT_SUBSCRIBE_TO_YOURSELF);
    }

    const existing = await this.subscriptionRepository.findBySubscriberAndAuthor(
      subscriberId,
      authorId,
    );

    if (existing) {
      throw new ConflictException(SUBSCRIPTION_ALREADY_EXISTS);
    }

    const entity = new SubscriptionEntity({
      subscriberId,
      authorId,
      createdAt: new Date(),
    });

    return this.subscriptionRepository.save(entity);
  }

  public async unsubscribe(
    authorId: string,
    subscriberId: string = STUB_USER_ID,
  ): Promise<void> {
    const existing = await this.subscriptionRepository.findBySubscriberAndAuthor(
      subscriberId,
      authorId,
    );

    if (!existing) {
      throw new NotFoundException(SUBSCRIPTION_NOT_FOUND);
    }

    await this.subscriptionRepository.deleteBySubscriberAndAuthor(
      subscriberId,
      authorId,
    );
  }

  public async findAuthorIdsBySubscriberId(
    subscriberId: string,
  ): Promise<string[]> {
    return this.subscriptionRepository.findAuthorIdsBySubscriberId(subscriberId);
  }

  public async countSubscribers(authorId: string): Promise<number> {
    return this.subscriptionRepository.countByAuthorId(authorId);
  }

  public toRdo(subscription: SubscriptionEntity) {
    return fillDto(SubscriptionRdo, subscription.toPOJO());
  }
}
