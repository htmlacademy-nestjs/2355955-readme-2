import { Injectable } from '@nestjs/common';
import { Subscription as PrismaSubscription } from '@prisma/client';
import { Subscription } from '@project/types';
import { BasePostgresRepository } from '@project/core-repository';
import { PrismaClientService } from '@project/post-models';
import { SubscriptionEntity } from './subscription.entity';

function mapPrismaSubscription(document: PrismaSubscription): Subscription {
  return {
    id: document.id,
    subscriberId: document.subscriberId,
    authorId: document.authorId,
    createdAt: document.createdAt,
  };
}

@Injectable()
export class SubscriptionRepository extends BasePostgresRepository<
  SubscriptionEntity,
  Subscription
> {
  constructor(protected readonly prismaClient: PrismaClientService) {
    super(prismaClient, SubscriptionEntity.fromObject);
  }

  public override async save(
    subscription: SubscriptionEntity,
  ): Promise<SubscriptionEntity> {
    const record = await this.prismaClient.subscription.create({
      data: {
        subscriberId: subscription.subscriberId,
        authorId: subscription.authorId,
      },
    });

    return this.createEntityFromDocument(mapPrismaSubscription(record));
  }

  public override async findById(id: string): Promise<SubscriptionEntity | null> {
    const document = await this.prismaClient.subscription.findFirst({
      where: { id },
    });

    if (!document) {
      return null;
    }

    return this.createEntityFromDocument(mapPrismaSubscription(document));
  }

  public async findBySubscriberAndAuthor(
    subscriberId: string,
    authorId: string,
  ): Promise<SubscriptionEntity | null> {
    const document = await this.prismaClient.subscription.findUnique({
      where: {
        subscriberId_authorId: {
          subscriberId,
          authorId,
        },
      },
    });

    if (!document) {
      return null;
    }

    return this.createEntityFromDocument(mapPrismaSubscription(document));
  }

  public async countByAuthorId(authorId: string): Promise<number> {
    return this.prismaClient.subscription.count({
      where: { authorId },
    });
  }

  public async findAuthorIdsBySubscriberId(
    subscriberId: string,
  ): Promise<string[]> {
    const documents = await this.prismaClient.subscription.findMany({
      where: { subscriberId },
      select: { authorId: true },
    });

    return documents.map((document) => document.authorId);
  }

  public async deleteBySubscriberAndAuthor(
    subscriberId: string,
    authorId: string,
  ): Promise<void> {
    await this.prismaClient.subscription.delete({
      where: {
        subscriberId_authorId: {
          subscriberId,
          authorId,
        },
      },
    });
  }
}
