/** Временная заглушка автора до появления JWT */
export const STUB_USER_ID = '00000000-0000-0000-0000-000000000001';

/** Временная заглушка репостера, чтобы можно было проверить flow без токена */
export const STUB_REPOSTER_USER_ID = '00000000-0000-0000-0000-000000000002';

export const POST_NOT_FOUND = 'Post not found';
export const CANNOT_REPOST_OWN_POST = 'Cannot repost own post';
export const POST_ALREADY_REPOSTED = 'Post already reposted';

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
export const SEARCH_POSTS_LIMIT = 20;
