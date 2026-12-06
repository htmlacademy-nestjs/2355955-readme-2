import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Current user password',
    example: '123456',
  })
  @IsString()
  public currentPassword!: string;

  @ApiProperty({
    description: 'New user password',
    example: '654321',
  })
  @IsString()
  public newPassword!: string;
}
