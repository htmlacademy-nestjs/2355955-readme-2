import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { NewsletterPost, PostType } from '@project/types';

@Schema({
  collection: 'newsletter-posts',
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class NewsletterPostModel extends Document implements NewsletterPost {
  @Prop({
    required: true,
    unique: true,
  })
  public postId!: string;

  @Prop({
    required: true,
    type: String,
    enum: PostType,
  })
  public type!: PostType;

  @Prop({
    required: true,
  })
  public title!: string;

  @Prop({
    required: true,
  })
  public publishedAt!: Date;

  @Prop({
    required: true,
    default: false,
  })
  public isSent!: boolean;

  public id?: string;
}

export const NewsletterPostSchema =
  SchemaFactory.createForClass(NewsletterPostModel);

NewsletterPostSchema.virtual('id').get(function () {
  return this._id.toString();
});
