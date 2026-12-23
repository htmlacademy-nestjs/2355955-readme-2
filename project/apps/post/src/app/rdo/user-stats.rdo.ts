import { ApiProperty } from '@nestjs/swagger';

export class UserStatsRdo {
  @ApiProperty({
    description: 'Number of published posts by the user',
    example: 12,
  })
  public postsCount!: number;

  @ApiProperty({
    description: 'Number of subscribers of the user',
    example: 34,
  })
  public subscribersCount!: number;
}
