import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '../dto/post.constant';
import { PostRdo } from './post.rdo';

export class TextPostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Text],
    example: PostType.Text,
  })
  public type!: PostType.Text;

  @ApiProperty({
    description: 'Post title',
    example: 'Useful tips for NestJS beginners',
  })
  public title!: string;

  @ApiProperty({
    description: 'Post announcement',
    example:
      'In this post we discuss useful patterns and practices for NestJS beginners and beyond.',
  })
  public announcement!: string;

  @ApiProperty({
    description: 'Post text',
    example:
      'Full publication text goes here and must contain at least one hundred characters to meet the project requirements for text posts.',
  })
  public text!: string;
}
