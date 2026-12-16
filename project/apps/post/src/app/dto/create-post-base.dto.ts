import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';
import { POST_TAG_REGEXP, POST_TAGS_MAX_COUNT } from '../post.constant';
import { normalizeTags } from '../normalize-tags';

export class CreatePostBaseDto {
  @ApiPropertyOptional({
    description:
      'Post tags. A tag starts with a letter, is 3–10 characters, and contains no spaces. Up to 8 tags.',
    example: ['nestjs', 'backend'],
    isArray: true,
    type: String,
  })
  @IsOptional()
  @Transform(({ value }) => normalizeTags(value))
  @IsArray()
  @ArrayMaxSize(POST_TAGS_MAX_COUNT)
  @IsString({ each: true })
  @Matches(POST_TAG_REGEXP, { each: true })
  public tags?: string[];
}
