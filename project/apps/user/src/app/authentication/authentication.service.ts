import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
  Logger,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import dayjs from 'dayjs';
import { SignOptions } from 'jsonwebtoken';
import { UserRepository } from '../user.repository';
import { RefreshTokenRepository } from '../refresh-token.repository';
import { RefreshTokenEntity } from '../refresh-token.entity';
import { CreateUserDto } from './dto/create-user.dto';
import {
  AUTH_REFRESH_TOKEN_INVALID,
  AUTH_USER_EXISTS,
  AUTH_USER_ID_MISSING,
  AUTH_USER_NOT_FOUND,
  AUTH_USER_PASSWORD_SAME,
  AUTH_USER_PASSWORD_WRONG,
} from './authentication.constant';
import { UserEntity } from '../user.entity';
import { LoginUserDto } from './dto/login-user.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import {
  RefreshTokenPayload,
  Token,
  TokenPayload,
  User,
} from '@project/types';

@Injectable()
export class AuthenticationService {
  private readonly logger = new Logger(AuthenticationService.name);
  constructor(
    private readonly userRepository: UserRepository,
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}
  public async register(dto: CreateUserDto) {
    const { email, firstname, lastname, password, avatarPath } = dto;

    const blogUser = {
      email,
      firstname,
      lastname,
      avatarPath,
      passwordHash: '',
      createdAt: dayjs().toDate(),
    };

    const existUser = await this.userRepository.findByEmail(email);
    if (existUser) {
      throw new ConflictException(AUTH_USER_EXISTS);
    }

    const user = await new UserEntity(blogUser).setPassword(password);

    return this.userRepository.save(user);
  }

  public async verifyUser(dto: LoginUserDto) {
    const { email, password } = dto;
    const existUser = await this.userRepository.findByEmail(email);

    if (!existUser) {
      throw new NotFoundException(AUTH_USER_NOT_FOUND);
    }

    if (!(await existUser.comparePassword(password))) {
      throw new UnauthorizedException(AUTH_USER_PASSWORD_WRONG);
    }

    return existUser;
  }

  public async getUser(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  public async getUsers(ids: string[]) {
    return this.userRepository.findByIds(ids);
  }

  public async changePassword(
    userId: string,
    dto: ChangePasswordDto,
  ): Promise<{ user: UserEntity; tokens: Token }> {
    const { currentPassword, newPassword } = dto;
    const existUser = await this.getUser(userId);

    if (!(await existUser.comparePassword(currentPassword))) {
      throw new UnauthorizedException(AUTH_USER_PASSWORD_WRONG);
    }

    if (await existUser.comparePassword(newPassword)) {
      throw new BadRequestException(AUTH_USER_PASSWORD_SAME);
    }

    await existUser.setPassword(newPassword);
    await this.userRepository.update(userId, existUser);
    const tokens = await this.createUserToken(existUser);

    return { user: existUser, tokens };
  }

  public async createRefreshUserToken(dto: RefreshTokenDto): Promise<{
    user: UserEntity;
    tokens: Token;
  }> {
    const payload = await this.verifyRefreshToken(dto.refreshToken);
    const existToken = await this.refreshTokenRepository.findByTokenId(
      payload.tokenId,
    );

    if (!existToken) {
      throw new UnauthorizedException(AUTH_REFRESH_TOKEN_INVALID);
    }

    await this.refreshTokenRepository.deleteByTokenId(payload.tokenId);
    const user = await this.getUser(payload.sub);
    const tokens = await this.createUserToken(user);

    return { user, tokens };
  }

  public async createUserToken(user: User): Promise<Token> {
    if (!user.id) {
      throw new HttpException(
        AUTH_USER_ID_MISSING,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    await this.refreshTokenRepository.deleteByUserId(user.id);

    const accessTokenPayload: TokenPayload = {
      sub: user.id,
      email: user.email,
      lastname: user.lastname,
      firstname: user.firstname,
    };
    const refreshTokenPayload: RefreshTokenPayload = {
      ...accessTokenPayload,
      tokenId: randomUUID(),
    };

    try {
      const accessToken = await this.jwtService.signAsync(accessTokenPayload);
      const refreshToken = await this.jwtService.signAsync(
        refreshTokenPayload,
        {
          secret: this.configService.getOrThrow<string>(
            'jwt.refreshTokenSecret',
          ),
          expiresIn: this.configService.getOrThrow<SignOptions['expiresIn']>(
            'jwt.refreshTokenExpiresIn',
          ),
        },
      );

      await this.refreshTokenRepository.save(
        new RefreshTokenEntity({
          tokenId: refreshTokenPayload.tokenId,
          userId: user.id,
          expiresAt: this.getTokenExpiresAt(refreshToken),
        }),
      );

      return { accessToken, refreshToken };
    } catch (error) {
      this.logger.error(
        `[Token generation error]: ${error instanceof Error ? error.message : String(error)}`,
      );
      throw new HttpException(
        'Ошибка при создании токена.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private async verifyRefreshToken(
    refreshToken: string,
  ): Promise<RefreshTokenPayload> {
    try {
      return await this.jwtService.verifyAsync<RefreshTokenPayload>(
        refreshToken,
        {
          secret: this.configService.getOrThrow<string>(
            'jwt.refreshTokenSecret',
          ),
        },
      );
    } catch {
      throw new UnauthorizedException(AUTH_REFRESH_TOKEN_INVALID);
    }
  }

  private getTokenExpiresAt(token: string): Date {
    const decoded = this.jwtService.decode<{ exp?: number }>(token);
    if (!decoded?.exp) {
      throw new HttpException(
        'Ошибка при создании токена.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return dayjs.unix(decoded.exp).toDate();
  }
}
