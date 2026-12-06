import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PostType } from '@project/types';
import { PostRdo } from './post.rdo';

export class LinkPostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Link],
    example: PostType.Link,
  })
  @Expose()
  public type!: PostType.Link;

  @ApiProperty({
    description: 'Link URL',
    example: 'https://nestjs.com',
  })
  @Expose()
  public link!: string;

  @ApiPropertyOptional({
    description: 'Link description',
    example: 'Official NestJS documentation website',
  })
  @Expose()
  public description?: string;
}
