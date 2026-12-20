import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PostType } from '@project/types';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import {
  POST_ANNOUNCEMENT_MAX_LENGTH,
  POST_ANNOUNCEMENT_MIN_LENGTH,
  POST_LINK_DESCRIPTION_MAX_LENGTH,
  POST_QUOTE_AUTHOR_MAX_LENGTH,
  POST_QUOTE_AUTHOR_MIN_LENGTH,
  POST_QUOTE_MAX_LENGTH,
  POST_QUOTE_MIN_LENGTH,
  POST_TAG_REGEXP,
  POST_TAGS_MAX_COUNT,
  POST_TEXT_MAX_LENGTH,
  POST_TEXT_MIN_LENGTH,
  POST_TITLE_MAX_LENGTH,
  POST_TITLE_MIN_LENGTH,
  YOUTUBE_URL_REGEXP,
} from '../post.constant';
import { normalizeTags } from '../normalize-tags';

export class CreatePostDto {
  @ApiProperty({
    description: 'Post type',
    enum: PostType,
    example: PostType.Video,
  })
  @IsEnum(PostType)
  public type!: PostType;

  @ApiPropertyOptional({
    description: 'Author user ID. Set by API Gateway from the access token.',
    example: '507f1f77bcf86cd799439011',
  })
  @IsOptional()
  @IsString()
  public userId?: string;

  @ApiPropertyOptional({
    description:
      'Post tags. A tag starts with a letter, is 3–10 characters, and contains no spaces. Up to 8 tags.',
    example: ['nestjs', 'backend'],
    isArray: true,
    type: String,
  })
  @IsOptional()
  @Transform(({ value }) => normalizeTags(value))
  @IsArray()
  @ArrayMaxSize(POST_TAGS_MAX_COUNT)
  @IsString({ each: true })
  @Matches(POST_TAG_REGEXP, { each: true })
  public tags?: string[];

  @ApiPropertyOptional({
    description: 'Post title. Required for video and text posts.',
    example: 'How to build NestJS REST API',
    minLength: POST_TITLE_MIN_LENGTH,
    maxLength: POST_TITLE_MAX_LENGTH,
  })
  @ValidateIf(
    (dto: CreatePostDto) =>
      dto.type === PostType.Video || dto.type === PostType.Text,
  )
  @IsString()
  @MinLength(POST_TITLE_MIN_LENGTH)
  @MaxLength(POST_TITLE_MAX_LENGTH)
  public title?: string;

  @ApiPropertyOptional({
    description: 'YouTube video URL. Required for video posts.',
    example: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Video)
  @IsUrl({ require_protocol: true })
  @Matches(YOUTUBE_URL_REGEXP)
  public videoUrl?: string;

  @ApiPropertyOptional({
    description: 'Post announcement. Required for text posts.',
    minLength: POST_ANNOUNCEMENT_MIN_LENGTH,
    maxLength: POST_ANNOUNCEMENT_MAX_LENGTH,
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Text)
  @IsString()
  @MinLength(POST_ANNOUNCEMENT_MIN_LENGTH)
  @MaxLength(POST_ANNOUNCEMENT_MAX_LENGTH)
  public announcement?: string;

  @ApiPropertyOptional({
    description: 'Post text. Required for text posts.',
    minLength: POST_TEXT_MIN_LENGTH,
    maxLength: POST_TEXT_MAX_LENGTH,
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Text)
  @IsString()
  @MinLength(POST_TEXT_MIN_LENGTH)
  @MaxLength(POST_TEXT_MAX_LENGTH)
  public text?: string;

  @ApiPropertyOptional({
    description: 'Quote text. Required for quote posts.',
    minLength: POST_QUOTE_MIN_LENGTH,
    maxLength: POST_QUOTE_MAX_LENGTH,
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Quote)
  @IsString()
  @MinLength(POST_QUOTE_MIN_LENGTH)
  @MaxLength(POST_QUOTE_MAX_LENGTH)
  public quote?: string;

  @ApiPropertyOptional({
    description: 'Quote author. Required for quote posts.',
    minLength: POST_QUOTE_AUTHOR_MIN_LENGTH,
    maxLength: POST_QUOTE_AUTHOR_MAX_LENGTH,
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Quote)
  @IsString()
  @MinLength(POST_QUOTE_AUTHOR_MIN_LENGTH)
  @MaxLength(POST_QUOTE_AUTHOR_MAX_LENGTH)
  public author?: string;

  @ApiPropertyOptional({
    description: 'Photo file path. Required for photo posts.',
    example: '/uploads/photo.jpg',
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Photo)
  @IsString()
  @IsNotEmpty()
  public photoPath?: string;

  @ApiPropertyOptional({
    description: 'Link URL. Required for link posts.',
    example: 'https://nestjs.com',
  })
  @ValidateIf((dto: CreatePostDto) => dto.type === PostType.Link)
  @IsUrl({ require_protocol: true })
  public link?: string;

  @ApiPropertyOptional({
    description: 'Link description. Optional for link posts.',
    maxLength: POST_LINK_DESCRIPTION_MAX_LENGTH,
  })
  @ValidateIf(
    (dto: CreatePostDto) =>
      dto.type === PostType.Link &&
      dto.description !== undefined &&
      dto.description !== null,
  )
  @IsString()
  @MaxLength(POST_LINK_DESCRIPTION_MAX_LENGTH)
  public description?: string;
}
