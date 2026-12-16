import { Module } from '@nestjs/common';
import { AuthenticationController } from './authentication.controller';
import { AuthenticationService } from './authentication.service';
import { UserRepository } from '../user.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModel, UserSchema } from '../user-model';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { getJwtOptions } from '@project/core-user-config';
import { JwtAccessStrategy } from './strategies/jwt-access.strategy';
import { JwtRefreshStrategy } from './strategies/jwt-refresh.strategy';
import { PassportModule } from '@nestjs/passport';
import {
  RefreshTokenModel,
  RefreshTokenSchema,
} from '../refresh-token-model';
import { RefreshTokenRepository } from '../refresh-token.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: UserModel.name,
        schema: UserSchema,
      },
      {
        name: RefreshTokenModel.name,
        schema: RefreshTokenSchema,
      },
    ]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: getJwtOptions,
    }),
    PassportModule,
  ],
  controllers: [AuthenticationController],
  providers: [
    AuthenticationService,
    UserRepository,
    RefreshTokenRepository,
    JwtAccessStrategy,
    JwtRefreshStrategy,
  ],
})
export class AuthenticationModule {}
