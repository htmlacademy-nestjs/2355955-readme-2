import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PostType } from '../dto/post.constant';
import { PostRdo } from './post.rdo';

export class LinkPostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Link],
    example: PostType.Link,
  })
  public type!: PostType.Link;

  @ApiProperty({
    description: 'Link URL',
    example: 'https://nestjs.com',
  })
  public link!: string;

  @ApiPropertyOptional({
    description: 'Link description',
    example: 'Official NestJS documentation website',
  })
  public description?: string;
}
