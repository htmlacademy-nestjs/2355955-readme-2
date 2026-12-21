import { NewsletterPost, PostType } from '@project/types';
import { Entity } from '@project/core-repository';

export class NewsletterPostEntity
  implements NewsletterPost, Entity<string, NewsletterPost>
{
  public id?: string;
  public postId!: string;
  public type!: PostType;
  public title!: string;
  public publishedAt!: Date;
  public isSent!: boolean;

  public toPOJO() {
    return {
      id: this.id,
      postId: this.postId,
      type: this.type,
      title: this.title,
      publishedAt: this.publishedAt,
      isSent: this.isSent,
    };
  }

  public populate(data: NewsletterPost): NewsletterPostEntity {
    this.id = data.id ?? undefined;
    this.postId = data.postId;
    this.type = data.type;
    this.title = data.title;
    this.publishedAt = data.publishedAt;
    this.isSent = data.isSent;

    return this;
  }

  static fromObject(data: NewsletterPost): NewsletterPostEntity {
    return new NewsletterPostEntity().populate(data);
  }
}
