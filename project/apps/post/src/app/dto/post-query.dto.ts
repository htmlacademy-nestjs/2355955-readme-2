import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';
import { PostSortBy, PostType, SortDirection } from '@project/types';
import {
  DEFAULT_PAGE,
  DEFAULT_POST_COUNT_LIMIT,
  MAX_POSTS_LIMIT,
  POST_TAG_REGEXP,
  POST_TAGS_MAX_COUNT,
  STUB_USER_ID,
} from '../post.constant';
import { normalizeTags } from '../normalize-tags';

export class PostQueryDto {
  @ApiPropertyOptional({
    description: 'Page size',
    example: DEFAULT_POST_COUNT_LIMIT,
    minimum: 1,
    maximum: MAX_POSTS_LIMIT,
    default: DEFAULT_POST_COUNT_LIMIT,
  })
  @Transform(({ value }) =>
    value !== undefined && value !== ''
      ? Number(value)
      : DEFAULT_POST_COUNT_LIMIT,
  )
  @IsInt()
  @Min(1)
  @Max(MAX_POSTS_LIMIT)
  @IsOptional()
  public limit: number = DEFAULT_POST_COUNT_LIMIT;

  @ApiPropertyOptional({
    description: 'Page number',
    example: DEFAULT_PAGE,
    minimum: 1,
    default: DEFAULT_PAGE,
  })
  @Transform(({ value }) =>
    value !== undefined && value !== '' ? Number(value) : DEFAULT_PAGE,
  )
  @IsInt()
  @Min(1)
  @IsOptional()
  public page: number = DEFAULT_PAGE;

  @ApiPropertyOptional({
    description: 'Sort direction',
    enum: SortDirection,
    default: SortDirection.Desc,
  })
  @IsEnum(SortDirection)
  @IsOptional()
  public sortDirection: SortDirection = SortDirection.Desc;

  @ApiPropertyOptional({
    description: 'Sort field',
    enum: PostSortBy,
    default: PostSortBy.PublishedAt,
  })
  @IsEnum(PostSortBy)
  @IsOptional()
  public sortBy: PostSortBy = PostSortBy.PublishedAt;

  @ApiPropertyOptional({
    description: 'Filter published posts by author user ID',
    example: STUB_USER_ID,
  })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  public userId?: string;

  @ApiPropertyOptional({
    description: 'Filter posts by type',
    enum: PostType,
    example: PostType.Text,
  })
  @IsEnum(PostType)
  @IsOptional()
  public type?: PostType;

  @ApiPropertyOptional({
    description:
      'Filter posts by tags. Tags are lowercased and deduplicated. Up to 8 tags.',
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
}
