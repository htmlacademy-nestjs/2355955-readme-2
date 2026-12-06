import { ApiExtraModels, ApiProperty, getSchemaPath } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { LinkPostRdo } from './link-post.rdo';
import { PhotoPostRdo } from './photo-post.rdo';
import { PostRdo } from './post.rdo';
import { QuotePostRdo } from './quote-post.rdo';
import { TextPostRdo } from './text-post.rdo';
import { VideoPostRdo } from './video-post.rdo';

@ApiExtraModels(
  VideoPostRdo,
  TextPostRdo,
  QuotePostRdo,
  PhotoPostRdo,
  LinkPostRdo,
)
export class PostWithPaginationRdo {
  @ApiProperty({
    description: 'Posts on the current page',
    type: 'array',
    items: {
      oneOf: [
        { $ref: getSchemaPath(VideoPostRdo) },
        { $ref: getSchemaPath(TextPostRdo) },
        { $ref: getSchemaPath(QuotePostRdo) },
        { $ref: getSchemaPath(PhotoPostRdo) },
        { $ref: getSchemaPath(LinkPostRdo) },
      ],
    },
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
