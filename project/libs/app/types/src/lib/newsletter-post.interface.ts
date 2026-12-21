import { PostType } from './post.interface';

export interface NewsletterPost {
  id?: string;
  postId: string;
  type: PostType;
  title: string;
  publishedAt: Date;
  isSent: boolean;
}
