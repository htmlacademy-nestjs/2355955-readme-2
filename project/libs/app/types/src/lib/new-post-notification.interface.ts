import { PostType } from './post.interface';

export interface NewPostNotification {
  postId: string;
  type: PostType;
  title: string;
  publishedAt: Date | string;
}
