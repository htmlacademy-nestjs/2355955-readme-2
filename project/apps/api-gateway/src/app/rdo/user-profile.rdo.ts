import { ApiProperty } from '@nestjs/swagger';
import { UserRdo } from './user.rdo';

export class UserProfileRdo extends UserRdo {
  @ApiProperty({
    description: 'User registration date',
    example: '2026-07-19T10:00:00.000Z',
  })
  public createdAt!: string;

  @ApiProperty({
    description: 'Number of published posts',
    example: 12,
  })
  public postsCount!: number;

  @ApiProperty({
    description: 'Number of subscribers',
    example: 34,
  })
  public subscribersCount!: number;
}
