import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { PostType } from '@project/types';
import {
  POST_QUOTE_AUTHOR_MAX_LENGTH,
  POST_QUOTE_AUTHOR_MIN_LENGTH,
  POST_QUOTE_MAX_LENGTH,
  POST_QUOTE_MIN_LENGTH,
} from '../post.constant';
import { CreatePostBaseDto } from './create-post-base.dto';

export class CreateQuotePostDto extends CreatePostBaseDto {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Quote],
    example: PostType.Quote,
  })
  public type!: PostType.Quote;

  @ApiProperty({
    description: 'Quote text',
    example: 'The only way to do great work is to love what you do every day.',
    minLength: POST_QUOTE_MIN_LENGTH,
    maxLength: POST_QUOTE_MAX_LENGTH,
  })
  @IsString()
  @MinLength(POST_QUOTE_MIN_LENGTH)
  @MaxLength(POST_QUOTE_MAX_LENGTH)
  public quote!: string;

  @ApiProperty({
    description: 'Quote author',
    example: 'Steve Jobs',
    minLength: POST_QUOTE_AUTHOR_MIN_LENGTH,
    maxLength: POST_QUOTE_AUTHOR_MAX_LENGTH,
  })
  @IsString()
  @MinLength(POST_QUOTE_AUTHOR_MIN_LENGTH)
  @MaxLength(POST_QUOTE_AUTHOR_MAX_LENGTH)
  public author!: string;
}
