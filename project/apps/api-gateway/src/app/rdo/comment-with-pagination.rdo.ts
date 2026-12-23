import { ApiProperty } from '@nestjs/swagger';
import { CommentRdo } from './comment.rdo';

export class CommentWithPaginationRdo {
  @ApiProperty({
    description: 'Comments on the current page',
    type: [CommentRdo],
  })
  public entities!: CommentRdo[];

  @ApiProperty({
    description: 'Total number of pages',
    example: 4,
  })
  public totalPages!: number;

  @ApiProperty({
    description: 'Total number of comments',
    example: 87,
  })
  public totalItems!: number;

  @ApiProperty({
    description: 'Current page',
    example: 1,
  })
  public currentPage!: number;

  @ApiProperty({
    description: 'Number of comments per page',
    example: 50,
  })
  public itemsPerPage!: number;
}
