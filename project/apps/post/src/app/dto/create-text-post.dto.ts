import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { PostType } from '@project/types';
import {
  POST_ANNOUNCEMENT_MAX_LENGTH,
  POST_ANNOUNCEMENT_MIN_LENGTH,
  POST_TEXT_MAX_LENGTH,
  POST_TEXT_MIN_LENGTH,
  POST_TITLE_MAX_LENGTH,
  POST_TITLE_MIN_LENGTH,
} from '../post.constant';
import { CreatePostBaseDto } from './create-post-base.dto';

export class CreateTextPostDto extends CreatePostBaseDto {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Text],
    example: PostType.Text,
  })
  public type!: PostType.Text;

  @ApiProperty({
    description: 'Post title',
    example: 'Useful tips for NestJS beginners',
    minLength: POST_TITLE_MIN_LENGTH,
    maxLength: POST_TITLE_MAX_LENGTH,
  })
  @IsString()
  @MinLength(POST_TITLE_MIN_LENGTH)
  @MaxLength(POST_TITLE_MAX_LENGTH)
  public title!: string;

  @ApiProperty({
    description: 'Post announcement',
    example:
      'In this post we discuss useful patterns and practices for NestJS beginners and beyond.',
    minLength: POST_ANNOUNCEMENT_MIN_LENGTH,
    maxLength: POST_ANNOUNCEMENT_MAX_LENGTH,
  })
  @IsString()
  @MinLength(POST_ANNOUNCEMENT_MIN_LENGTH)
  @MaxLength(POST_ANNOUNCEMENT_MAX_LENGTH)
  public announcement!: string;

  @ApiProperty({
    description: 'Post text',
    example:
      'Full publication text goes here and must contain at least one hundred characters to meet the project requirements for text posts.',
    minLength: POST_TEXT_MIN_LENGTH,
    maxLength: POST_TEXT_MAX_LENGTH,
  })
  @IsString()
  @MinLength(POST_TEXT_MIN_LENGTH)
  @MaxLength(POST_TEXT_MAX_LENGTH)
  public text!: string;
}
