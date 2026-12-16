import { Entity } from '@project/core-repository';
import { Subscription } from '@project/types';

export class SubscriptionEntity
  implements Subscription, Entity<string, Subscription>
{
  public id?: string;
  public subscriberId: string;
  public authorId: string;
  public createdAt: Date;

  constructor(subscription: Subscription) {
    this.id = subscription.id;
    this.subscriberId = subscription.subscriberId;
    this.authorId = subscription.authorId;
    this.createdAt = subscription.createdAt;
  }

  public toPOJO(): Subscription {
    return {
      id: this.id,
      subscriberId: this.subscriberId,
      authorId: this.authorId,
      createdAt: this.createdAt,
    };
  }

  static fromObject(object: Subscription): SubscriptionEntity {
    return new SubscriptionEntity(object);
  }
}
