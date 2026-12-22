import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PostStatus } from '../dto/post.constant';
import { AuthorRdo } from './author.rdo';
import { CommentRdo } from './comment.rdo';
import { LikeRdo } from './like.rdo';

export class PostRdo {
  @ApiProperty({
    description: 'The uniq post ID',
    example: '13',
  })
  public id!: string;

  @ApiProperty({
    description: 'Post author ID',
    example: '00000000-0000-0000-0000-000000000001',
  })
  public userId!: string;

  @ApiProperty({
    description: 'Post author profile',
    type: AuthorRdo,
    nullable: true,
  })
  public user!: AuthorRdo | null;

  @ApiProperty({
    description: 'Post status',
    enum: PostStatus,
    example: PostStatus.Published,
  })
  public status!: PostStatus;

  @ApiPropertyOptional({
    description: 'Post tags',
    example: ['nestjs', 'backend'],
    isArray: true,
    type: String,
  })
  public tags?: string[];

  @ApiProperty({
    description: 'Post creation date',
    example: '2026-07-19T10:00:00.000Z',
  })
  public createdAt!: string;

  @ApiProperty({
    description: 'Post publication date',
    example: '2026-07-19T12:00:00.000Z',
  })
  public publishedAt!: string;

  @ApiProperty({
    description: 'Whether the post is a repost',
    example: false,
  })
  public isRepost!: boolean;

  @ApiPropertyOptional({
    description: 'Original post ID (for reposts)',
    example: '42',
  })
  public originalPostId?: string;

  @ApiPropertyOptional({
    description: 'Original post author ID (for reposts)',
    example: '00000000-0000-0000-0000-000000000002',
  })
  public originalPostUserId?: string;

  @ApiPropertyOptional({
    description: 'Post likes',
    type: [LikeRdo],
  })
  public likes?: LikeRdo[];

  @ApiPropertyOptional({
    description: 'Post comments',
    type: [CommentRdo],
  })
  public comments?: CommentRdo[];
}
