import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { PostType } from '@project/types';
import { POST_LINK_DESCRIPTION_MAX_LENGTH } from '../post.constant';
import { CreatePostBaseDto } from './create-post-base.dto';

export class CreateLinkPostDto extends CreatePostBaseDto {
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
  @IsUrl({ require_protocol: true })
  public link!: string;

  @ApiPropertyOptional({
    description: 'Link description',
    example: 'Official NestJS documentation website',
    maxLength: POST_LINK_DESCRIPTION_MAX_LENGTH,
  })
  @IsOptional()
  @IsString()
  @MaxLength(POST_LINK_DESCRIPTION_MAX_LENGTH)
  public description?: string;
}
