import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '../dto/post.constant';
import { PostRdo } from './post.rdo';

export class PhotoPostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Photo],
    example: PostType.Photo,
  })
  public type!: PostType.Photo;

  @ApiProperty({
    description: 'Photo file path',
    example: '/uploads/photo.jpg',
  })
  public photoPath!: string;
}
