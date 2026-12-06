import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  AUTH_USER_EMAIL_NOT_VALID,
  AUTH_USER_NAME_MAX_LENGTH,
  AUTH_USER_NAME_MIN_LENGTH,
  AUTH_USER_PASSWORD_MAX_LENGTH,
  AUTH_USER_PASSWORD_MIN_LENGTH,
} from '../authentication.constant';

export class CreateUserDto {
  @ApiProperty({
    description: 'User unique address',
    example: 'user@user.ru',
  })
  @IsEmail({}, { message: AUTH_USER_EMAIL_NOT_VALID })
  public email!: string;

  @ApiPropertyOptional({
    description: 'User avatar path',
    example: '/images/user.png',
  })
  @IsOptional()
  @IsString()
  public avatarPath?: string;

  @ApiProperty({
    description: 'User first name',
    example: 'Keks',
    minLength: AUTH_USER_NAME_MIN_LENGTH,
    maxLength: AUTH_USER_NAME_MAX_LENGTH,
  })
  @IsString()
  @MinLength(AUTH_USER_NAME_MIN_LENGTH)
  @MaxLength(AUTH_USER_NAME_MAX_LENGTH)
  public firstname!: string;

  @ApiProperty({
    description: 'User last name',
    example: 'Ivanov',
    minLength: AUTH_USER_NAME_MIN_LENGTH,
    maxLength: AUTH_USER_NAME_MAX_LENGTH,
  })
  @IsString()
  @MinLength(AUTH_USER_NAME_MIN_LENGTH)
  @MaxLength(AUTH_USER_NAME_MAX_LENGTH)
  public lastname!: string;

  @ApiProperty({
    description: 'User password',
    example: '123456',
    minLength: AUTH_USER_PASSWORD_MIN_LENGTH,
    maxLength: AUTH_USER_PASSWORD_MAX_LENGTH,
  })
  @IsString()
  @MinLength(AUTH_USER_PASSWORD_MIN_LENGTH)
  @MaxLength(AUTH_USER_PASSWORD_MAX_LENGTH)
  public password!: string;
}
