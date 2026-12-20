import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { BaseMongoRepository } from '@project/core-repository';
import { NewsletterPostEntity } from './newsletter-post.entity';
import { NewsletterPostModel } from './newsletter-post.model';

@Injectable()
export class NewsletterPostRepository extends BaseMongoRepository<
  NewsletterPostEntity,
  NewsletterPostModel
> {
  constructor(
    @InjectModel(NewsletterPostModel.name)
    newsletterPostModel: Model<NewsletterPostModel>,
  ) {
    super(newsletterPostModel, NewsletterPostEntity.fromObject);
  }

  public async findByPostId(
    postId: string,
  ): Promise<NewsletterPostEntity | null> {
    const document = await this.model.findOne({ postId }).exec();
    if (!document) {
      return null;
    }
    return this.createEntityFromDocument(document);
  }

  public async findUnsent(): Promise<NewsletterPostEntity[]> {
    const documents = await this.model
      .find({ isSent: false })
      .sort({ publishedAt: 1 })
      .exec();

    return documents
      .map((document) => this.createEntityFromDocument(document))
      .filter((entity): entity is NewsletterPostEntity => entity !== null);
  }

  public async markAsSent(ids: string[]): Promise<void> {
    if (!ids.length) {
      return;
    }

    await this.model.updateMany({ _id: { $in: ids } }, { isSent: true }).exec();
  }
}
