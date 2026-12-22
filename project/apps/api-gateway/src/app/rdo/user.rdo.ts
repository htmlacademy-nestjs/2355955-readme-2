import { ApiProperty } from '@nestjs/swagger';

export class UserRdo {
  @ApiProperty({
    description: 'The uniq user ID',
    example: '13',
  })
  public id!: string;

  @ApiProperty({
    description: 'User avatar path',
    example: '/images/user.png',
  })
  public avatarPath!: string;

  @ApiProperty({
    description: 'User email',
    example: 'user@user.local',
  })
  public email!: string;

  @ApiProperty({
    description: 'User first name',
    example: 'Keks',
  })
  public firstname!: string;

  @ApiProperty({
    description: 'User last name',
    example: 'Keks',
  })
  public lastname!: string;
}
