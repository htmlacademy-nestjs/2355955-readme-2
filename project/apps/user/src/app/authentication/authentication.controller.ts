import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserRdo } from './rdo/user.rdo';
import { fillDto } from '@project/helpers';
import { MongoIdValidationPipe } from '@project/core-pipes';
import { LoginUserDto } from './dto/login-user.dto';
import { LoggedUserRdo } from './rdo/logged-user.rdo';
import { ApiBearerAuth, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { TokenPayload } from '@project/types';
import { NotifyService } from '../notification/notify.service';

@ApiTags('authentication')
@Controller('auth')
export class AuthenticationController {
  constructor(
    private readonly authenticationService: AuthenticationService,
    private readonly notifyService: NotifyService,
  ) {}

  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The new user has been successfully created.',
    type: UserRdo,
  })
  @Post('register')
  public async create(@Body() dto: CreateUserDto) {
    const newUser = await this.authenticationService.register(dto);
    const { email, firstname, lastname } = newUser;
    await this.notifyService.registerSubscriber({ email, firstname, lastname });
    return fillDto(UserRdo, newUser.toPOJO());
  }

  @ApiResponse({
    type: LoggedUserRdo,
    status: HttpStatus.OK,
    description: 'User has been successfully logged.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Password or Login is wrong.',
  })
  @Post('login')
  public async login(@Body() dto: LoginUserDto) {
    const verifiedUser = await this.authenticationService.verifyUser(dto);
    const userToken =
      await this.authenticationService.createUserToken(verifiedUser);
    return fillDto(LoggedUserRdo, { ...verifiedUser.toPOJO(), ...userToken });
  }

  @ApiResponse({
    type: LoggedUserRdo,
    status: HttpStatus.OK,
    description: 'Access token has been successfully refreshed.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Refresh token is invalid or expired.',
  })
  @UseGuards(JwtRefreshGuard)
  @Post('refresh')
  public async refresh(@Body() dto: RefreshTokenDto) {
    const { user, tokens } =
      await this.authenticationService.createRefreshUserToken(dto);
    return fillDto(LoggedUserRdo, { ...user.toPOJO(), ...tokens });
  }

  @ApiBearerAuth('access-token')
  @ApiResponse({
    type: LoggedUserRdo,
    status: HttpStatus.OK,
    description: 'Password has been successfully changed.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is invalid or current password is wrong.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'New password matches the current one.',
  })
  @UseGuards(JwtAuthGuard)
  @Post('change-password')
  public async changePassword(
    @Req() { user }: { user: TokenPayload },
    @Body() dto: ChangePasswordDto,
  ) {
    const { user: existUser, tokens } =
      await this.authenticationService.changePassword(user.sub, dto);
    return fillDto(LoggedUserRdo, { ...existUser.toPOJO(), ...tokens });
  }

  @ApiQuery({
    name: 'ids',
    required: false,
    isArray: true,
    description: 'User IDs to fetch',
    example: ['507f1f77bcf86cd799439011'],
  })
  @ApiResponse({
    type: [UserRdo],
    status: HttpStatus.OK,
    description: 'Users found by IDs',
  })
  @Get('list')
  public async list(@Query('ids') ids?: string | string[]) {
    const users = await this.authenticationService.getUsers(
      this.normalizeIds(ids),
    );
    return fillDto(
      UserRdo,
      users.map((user) => user.toPOJO()),
    );
  }

  @ApiBearerAuth('access-token')
  @ApiResponse({
    type: UserRdo,
    status: HttpStatus.OK,
    description: 'User found',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is invalid.',
  })
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  public async show(@Param('id', MongoIdValidationPipe) id: string) {
    const existUser = await this.authenticationService.getUser(id);
    return fillDto(UserRdo, existUser.toPOJO());
  }
  @UseGuards(JwtAuthGuard)
  @Post('check')
  public async checkToken(@Req() { user }: { user: TokenPayload }) {
    return user;
  }

  private normalizeIds(ids?: string | string[]): string[] {
    if (!ids) {
      return [];
    }

    const values = Array.isArray(ids) ? ids : [ids];
    return [
      ...new Set(
        values
          .flatMap((value) => value.split(','))
          .map((value) => value.trim())
          .filter(Boolean),
      ),
    ];
  }
}
