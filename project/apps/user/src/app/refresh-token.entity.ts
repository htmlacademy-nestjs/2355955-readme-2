import { RefreshToken } from '@project/types';
import { Entity } from '@project/core-repository';

export class RefreshTokenEntity implements RefreshToken, Entity<string> {
  public id?: string;
  public tokenId: string;
  public userId: string;
  public expiresAt: Date;
  public createdAt?: Date;

  constructor(token: RefreshToken) {
    this.id = token.id;
    this.tokenId = token.tokenId;
    this.userId = token.userId;
    this.expiresAt = token.expiresAt;
    this.createdAt = token.createdAt;
  }

  public toPOJO() {
    return {
      id: this.id,
      tokenId: this.tokenId,
      userId: this.userId,
      expiresAt: this.expiresAt,
      createdAt: this.createdAt,
    };
  }

  static fromObject(data: RefreshToken): RefreshTokenEntity {
    return new RefreshTokenEntity(data);
  }
}
