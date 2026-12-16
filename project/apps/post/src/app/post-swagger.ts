import { getSchemaPath } from '@nestjs/swagger';
import { CreateLinkPostDto } from './dto/create-link-post.dto';
import { CreatePhotoPostDto } from './dto/create-photo-post.dto';
import { CreateQuotePostDto } from './dto/create-quote-post.dto';
import { CreateTextPostDto } from './dto/create-text-post.dto';
import { CreateVideoPostDto } from './dto/create-video-post.dto';
import { LinkPostRdo } from './rdo/link-post.rdo';
import { PhotoPostRdo } from './rdo/photo-post.rdo';
import { QuotePostRdo } from './rdo/quote-post.rdo';
import { TextPostRdo } from './rdo/text-post.rdo';
import { VideoPostRdo } from './rdo/video-post.rdo';

export const POST_CREATE_SWAGGER_MODELS = [
  CreateVideoPostDto,
  CreateTextPostDto,
  CreateQuotePostDto,
  CreatePhotoPostDto,
  CreateLinkPostDto,
];

export const POST_RDO_SWAGGER_MODELS = [
  VideoPostRdo,
  TextPostRdo,
  QuotePostRdo,
  PhotoPostRdo,
  LinkPostRdo,
];

export const POST_SWAGGER_EXTRA_MODELS = [
  ...POST_CREATE_SWAGGER_MODELS,
  ...POST_RDO_SWAGGER_MODELS,
];

export const postCreateBodySchema = {
  oneOf: POST_CREATE_SWAGGER_MODELS.map((model) => ({
    $ref: getSchemaPath(model),
  })),
};

export const postRdoSchema = {
  oneOf: POST_RDO_SWAGGER_MODELS.map((model) => ({
    $ref: getSchemaPath(model),
  })),
};

export const postRdoArraySchema = {
  type: 'array' as const,
  items: postRdoSchema,
};
