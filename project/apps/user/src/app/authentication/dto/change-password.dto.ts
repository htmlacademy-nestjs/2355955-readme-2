import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';
import {
  AUTH_USER_PASSWORD_MAX_LENGTH,
  AUTH_USER_PASSWORD_MIN_LENGTH,
} from '../authentication.constant';

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Current user password',
    example: '123456',
    minLength: AUTH_USER_PASSWORD_MIN_LENGTH,
    maxLength: AUTH_USER_PASSWORD_MAX_LENGTH,
  })
  @IsString()
  @MinLength(AUTH_USER_PASSWORD_MIN_LENGTH)
  @MaxLength(AUTH_USER_PASSWORD_MAX_LENGTH)
  public currentPassword!: string;

  @ApiProperty({
    description: 'New user password',
    example: '654321',
    minLength: AUTH_USER_PASSWORD_MIN_LENGTH,
    maxLength: AUTH_USER_PASSWORD_MAX_LENGTH,
  })
  @IsString()
  @MinLength(AUTH_USER_PASSWORD_MIN_LENGTH)
  @MaxLength(AUTH_USER_PASSWORD_MAX_LENGTH)
  public newPassword!: string;
}
