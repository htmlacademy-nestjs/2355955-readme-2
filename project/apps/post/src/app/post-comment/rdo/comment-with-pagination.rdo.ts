import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { CommentRdo } from './comment.rdo';

export class CommentWithPaginationRdo {
  @ApiProperty({
    description: 'Comments on the current page',
    type: [CommentRdo],
  })
  @Expose()
  @Transform(({ value }) => value)
  public entities!: CommentRdo[];

  @ApiProperty({
    description: 'Total number of pages',
    example: 4,
  })
  @Expose()
  public totalPages!: number;

  @ApiProperty({
    description: 'Total number of comments',
    example: 87,
  })
  @Expose()
  public totalItems!: number;

  @ApiProperty({
    description: 'Current page',
    example: 1,
  })
  @Expose()
  public currentPage!: number;

  @ApiProperty({
    description: 'Number of comments per page',
    example: 50,
  })
  @Expose()
  public itemsPerPage!: number;
}
