import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UserRdo {
  @Expose()
  @ApiProperty({
    description: 'The uniq user ID',
    example: '13',
  })
  public id!: string;

  @ApiProperty({
    description: 'User avatar path',
    example: '/images/user.png',
  })
  @Expose()
  public avatarPath!: string;

  @ApiProperty({
    description: 'User email',
    example: 'user@user.local',
  })
  @Expose()
  public email!: string;

  @ApiProperty({
    description: 'User first name',
    example: 'Keks',
  })
  @Expose()
  public firstname!: string;

  @ApiProperty({
    description: 'User last name',
    example: 'Keks',
  })
  @Expose()
  public lastname!: string;

  @ApiProperty({
    description: 'User registration date',
    example: '2026-07-19T10:00:00.000Z',
  })
  @Expose()
  public createdAt!: string;
}
