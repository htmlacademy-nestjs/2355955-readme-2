import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AuthorRdo {
  @ApiProperty({
    description: 'The uniq user ID',
    example: '507f1f77bcf86cd799439011',
  })
  public id!: string;

  @ApiPropertyOptional({
    description: 'User avatar path',
    example: '/images/user.png',
  })
  public avatarPath?: string;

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

  @ApiProperty({
    description: 'User registration date',
    example: '2026-07-19T10:00:00.000Z',
  })
  public createdAt!: string;
}
