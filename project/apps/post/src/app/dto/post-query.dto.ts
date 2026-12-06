import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { PostSortBy, SortDirection } from '@project/types';
import {
  DEFAULT_PAGE,
  DEFAULT_POST_COUNT_LIMIT,
  MAX_POSTS_LIMIT,
  STUB_USER_ID,
} from '../post.constant';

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
}
