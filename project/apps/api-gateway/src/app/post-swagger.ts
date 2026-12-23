import { getSchemaPath } from '@nestjs/swagger';
import { AuthorRdo } from './rdo/author.rdo';
import { LinkPostRdo } from './rdo/link-post.rdo';
import { PhotoPostRdo } from './rdo/photo-post.rdo';
import { QuotePostRdo } from './rdo/quote-post.rdo';
import { TextPostRdo } from './rdo/text-post.rdo';
import { VideoPostRdo } from './rdo/video-post.rdo';

export const POST_RDO_SWAGGER_MODELS = [
  AuthorRdo,
  VideoPostRdo,
  TextPostRdo,
  QuotePostRdo,
  PhotoPostRdo,
  LinkPostRdo,
];

export const postRdoSchema = {
  oneOf: POST_RDO_SWAGGER_MODELS.map((model) => ({
    $ref: getSchemaPath(model),
  })),
};

export const postRdoArraySchema = {
  type: 'array' as const,
  items: postRdoSchema,
};
