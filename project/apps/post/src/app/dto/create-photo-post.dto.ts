import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { PostType } from '@project/types';
import { CreatePostBaseDto } from './create-post-base.dto';

export class CreatePhotoPostDto extends CreatePostBaseDto {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Photo],
    example: PostType.Photo,
  })
  public type!: PostType.Photo;

  @ApiProperty({
    description: 'Photo file path. Max size 1MB. Allowed formats: jpg, png',
    example: '/uploads/photo.jpg',
  })
  @IsString()
  @IsNotEmpty()
  public photoPath!: string;
}
