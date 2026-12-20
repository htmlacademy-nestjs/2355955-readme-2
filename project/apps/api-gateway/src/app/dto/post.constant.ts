export enum PostType {
  Video = 'video',
  Text = 'text',
  Quote = 'quote',
  Photo = 'photo',
  Link = 'link',
}

export enum PostStatus {
  Published = 'published',
  Draft = 'draft',
}

export enum SortDirection {
  Asc = 'asc',
  Desc = 'desc',
}

export enum PostSortBy {
  PublishedAt = 'publishedAt',
  Likes = 'likes',
  Comments = 'comments',
}

export const POST_TITLE_MIN_LENGTH = 20;
export const POST_TITLE_MAX_LENGTH = 50;
export const POST_ANNOUNCEMENT_MIN_LENGTH = 50;
export const POST_ANNOUNCEMENT_MAX_LENGTH = 255;
export const POST_TEXT_MIN_LENGTH = 100;
export const POST_TEXT_MAX_LENGTH = 1024;
export const POST_QUOTE_MIN_LENGTH = 20;
export const POST_QUOTE_MAX_LENGTH = 300;
export const POST_QUOTE_AUTHOR_MIN_LENGTH = 3;
export const POST_QUOTE_AUTHOR_MAX_LENGTH = 50;
export const POST_LINK_DESCRIPTION_MAX_LENGTH = 300;
export const POST_TAGS_MAX_COUNT = 8;
export const POST_TAG_REGEXP = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё0-9]{2,9}$/;
export const YOUTUBE_URL_REGEXP =
  /^https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)[\w-]{6,}/;

export const DEFAULT_POST_COUNT_LIMIT = 25;
export const MAX_POSTS_LIMIT = 25;
export const DEFAULT_PAGE = 1;

export const COMMENT_TEXT_MIN_LENGTH = 10;
export const COMMENT_TEXT_MAX_LENGTH = 300;
export const DEFAULT_COMMENT_COUNT_LIMIT = 50;
export const MAX_COMMENTS_LIMIT = 50;
