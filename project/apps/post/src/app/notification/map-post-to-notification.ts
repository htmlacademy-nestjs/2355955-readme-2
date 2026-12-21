import { NewPostNotification, PostType } from '@project/types';

import { PostEntity } from '../entity/post-entity.type';

function getPostTitle(post: PostEntity): string {
  switch (post.type) {
    case PostType.Video:
    case PostType.Text:
      return post.title;
    case PostType.Quote:
      return post.quote;
    case PostType.Photo:
      return 'Фотопубликация';
    case PostType.Link:
      return post.description || post.link;
    default:
      return 'Новая публикация';
  }
}

export function mapPostToNotification(post: PostEntity): NewPostNotification {
  return {
    postId: post.id as string,
    type: post.type,
    title: getPostTitle(post),
    publishedAt: post.publishedAt,
  };
}
