import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '../dto/post.constant';
import { PostRdo } from './post.rdo';

export class QuotePostRdo extends PostRdo {
  @ApiProperty({
    description: 'Post type',
    enum: [PostType.Quote],
    example: PostType.Quote,
  })
  public type!: PostType.Quote;

  @ApiProperty({
    description: 'Quote text',
    example: 'The only way to do great work is to love what you do every day.',
  })
  public quote!: string;

  @ApiProperty({
    description: 'Quote author',
    example: 'Steve Jobs',
  })
  public author!: string;
}
