import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import {
  DEFAULT_COMMENT_COUNT_LIMIT,
  DEFAULT_PAGE,
  MAX_COMMENTS_LIMIT,
} from '../comment.constant';

export class CommentQueryDto {
  @ApiPropertyOptional({
    description: 'Page size',
    example: DEFAULT_COMMENT_COUNT_LIMIT,
    minimum: 1,
    maximum: MAX_COMMENTS_LIMIT,
    default: DEFAULT_COMMENT_COUNT_LIMIT,
  })
  @Transform(({ value }) =>
    value !== undefined && value !== ''
      ? Number(value)
      : DEFAULT_COMMENT_COUNT_LIMIT,
  )
  @IsInt()
  @Min(1)
  @Max(MAX_COMMENTS_LIMIT)
  @IsOptional()
  public limit: number = DEFAULT_COMMENT_COUNT_LIMIT;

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
}
