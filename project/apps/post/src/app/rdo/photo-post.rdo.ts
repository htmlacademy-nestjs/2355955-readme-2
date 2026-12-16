import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '@project/types';
import { PostRdo } from './post.rdo';

export class PhotoPostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Photo],
    example: PostType.Photo,
  })
  @Expose()
  public type!: PostType.Photo;

  @ApiProperty({
    description: 'Photo file path',
    example: '/uploads/photo.jpg',
  })
  @Expose()
  public photoPath!: string;
}
