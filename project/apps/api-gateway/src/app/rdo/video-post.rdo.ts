import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '../dto/post.constant';
import { PostRdo } from './post.rdo';

export class VideoPostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Video],
    example: PostType.Video,
  })
  public type!: PostType.Video;

  @ApiProperty({
    description: 'Post title',
    example: 'How to build NestJS REST API',
  })
  public title!: string;

  @ApiProperty({
    description: 'YouTube video URL',
    example: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  })
  public videoUrl!: string;
}
