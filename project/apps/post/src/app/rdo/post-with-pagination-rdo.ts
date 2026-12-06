import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { PostRdo } from './post.rdo';

export class PostWithPaginationRdo {
  @ApiProperty({
    description: 'Posts on the current page',
    type: [PostRdo],
  })
  @Expose()
  @Transform(({ value }) => value)
  public entities!: PostRdo[];

  @ApiProperty({
    description: 'Total number of pages',
    example: 4,
  })
  @Expose()
  public totalPages!: number;

  @ApiProperty({
    description: 'Total number of published posts',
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
    description: 'Number of posts per page',
    example: 25,
  })
  @Expose()
  public itemsPerPage!: number;
}
