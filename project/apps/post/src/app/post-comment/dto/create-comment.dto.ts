import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import {
  COMMENT_TEXT_MAX_LENGTH,
  COMMENT_TEXT_MIN_LENGTH,
} from '../comment.constant';

export class CreateCommentDto {
  @ApiProperty({
    description: 'Comment text',
    example: 'Great post!',
    minLength: COMMENT_TEXT_MIN_LENGTH,
    maxLength: COMMENT_TEXT_MAX_LENGTH,
  })
  @IsString()
  @MinLength(COMMENT_TEXT_MIN_LENGTH)
  @MaxLength(COMMENT_TEXT_MAX_LENGTH)
  public text!: string;

  @ApiPropertyOptional({
    description: 'Author user ID. Set by API Gateway from the access token.',
    example: '507f1f77bcf86cd799439011',
  })
  @IsOptional()
  @IsString()
  public userId?: string;
}
