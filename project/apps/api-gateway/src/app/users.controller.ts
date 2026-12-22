import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Req,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { ApplicationServiceURL } from './app.config';
import { LoginUserDto } from './dto/login-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { LoggedUserRdo } from './rdo/logged-user.rdo';
import { UserRdo } from './rdo/user.rdo';
import { UserProfileRdo } from './rdo/user-profile.rdo';
import { AggregationService } from './aggregation.service';

@ApiTags('users')
@Controller('users')
@UseFilters(AxiosExceptionFilter)
export class UsersController {
  constructor(
    private readonly httpService: HttpService,
    private readonly aggregationService: AggregationService,
  ) {}

  @ApiOperation({
    summary: 'Register a new user',
    description: 'Creates a user account and returns the public user profile.',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The new user has been successfully created.',
    type: UserRdo,
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'User with this email already exists.',
  })
  @Post('register')
  public async register(@Body() createUserDto: CreateUserDto) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Users}/register`,
      createUserDto,
    );
    return data;
  }

  @ApiOperation({
    summary: 'Log in',
    description: 'Authenticates a user and returns access and refresh tokens.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User has been successfully logged in.',
    type: LoggedUserRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Password or login is wrong.',
  })
  @Post('login')
  public async login(@Body() loginUserDto: LoginUserDto) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Users}/login`,
      loginUserDto,
    );
    return data;
  }

  @ApiOperation({
    summary: 'Refresh tokens',
    description: 'Issues a new access token and refresh token pair.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Access token has been successfully refreshed.',
    type: LoggedUserRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Refresh token is invalid or expired.',
  })
  @Post('refresh')
  public async refreshToken(@Body() refreshTokenDto: RefreshTokenDto) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Users}/refresh`,
      refreshTokenDto,
    );
    return data;
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Change password',
    description: 'Changes the password of the authenticated user.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Password has been successfully changed.',
    type: LoggedUserRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is invalid or current password is wrong.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'New password matches the current one.',
  })
  @UseGuards(CheckAuthGuard)
  @Post('change-password')
  public async changePassword(
    @Body() changePasswordDto: ChangePasswordDto,
    @Req() req: Request,
  ) {
    const { data } = await this.httpService.axiosRef.post(
      `${ApplicationServiceURL.Users}/change-password`,
      changePasswordDto,
      {
        headers: {
          Authorization: req.headers['authorization'],
        },
      },
    );
    return data;
  }

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Get user by ID',
    description:
      'Returns the user profile with registration date, publication count and subscriber count.',
  })
  @ApiParam({
    name: 'id',
    description: 'User ID',
    example: '507f1f77bcf86cd799439011',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User found.',
    type: UserProfileRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is invalid.',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User not found.',
  })
  @UseGuards(CheckAuthGuard)
  @Get(':id')
  public async show(@Param('id') id: string, @Req() req: Request) {
    return this.aggregationService.getUserProfile(
      id,
      req.headers['authorization'],
    );
  }
}
