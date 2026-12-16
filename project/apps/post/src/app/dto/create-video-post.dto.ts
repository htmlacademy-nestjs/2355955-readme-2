import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PostType } from '@project/types';
import {
  POST_TITLE_MAX_LENGTH,
  POST_TITLE_MIN_LENGTH,
  YOUTUBE_URL_REGEXP,
} from '../post.constant';
import { CreatePostBaseDto } from './create-post-base.dto';

export class CreateVideoPostDto extends CreatePostBaseDto {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Video],
    example: PostType.Video,
  })
  public type!: PostType.Video;

  @ApiProperty({
    description: 'Post title',
    example: 'How to build NestJS REST API',
    minLength: POST_TITLE_MIN_LENGTH,
    maxLength: POST_TITLE_MAX_LENGTH,
  })
  @IsString()
  @MinLength(POST_TITLE_MIN_LENGTH)
  @MaxLength(POST_TITLE_MAX_LENGTH)
  public title!: string;

  @ApiProperty({
    description: 'YouTube video URL',
    example: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  })
  @IsUrl({ require_protocol: true })
  @Matches(YOUTUBE_URL_REGEXP)
  public videoUrl!: string;
}
