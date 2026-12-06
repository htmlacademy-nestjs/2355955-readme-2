import { BaseMongoRepository } from '@project/core-repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RefreshTokenEntity } from './refresh-token.entity';
import { RefreshTokenModel } from './refresh-token-model';

@Injectable()
export class RefreshTokenRepository extends BaseMongoRepository<
  RefreshTokenEntity,
  RefreshTokenModel
> {
  constructor(
    @InjectModel(RefreshTokenModel.name)
    private readonly refreshTokenModel: Model<RefreshTokenModel>,
  ) {
    super(refreshTokenModel, RefreshTokenEntity.fromObject);
  }

  public async findByTokenId(
    tokenId: string,
  ): Promise<RefreshTokenEntity | null> {
    const document = await this.refreshTokenModel.findOne({ tokenId }).exec();
    if (!document) {
      return null;
    }

    return this.createEntityFromDocument(document);
  }

  public async deleteByTokenId(tokenId: string): Promise<void> {
    await this.refreshTokenModel.deleteOne({ tokenId }).exec();
  }

  public async deleteByUserId(userId: string): Promise<void> {
    await this.refreshTokenModel.deleteMany({ userId }).exec();
  }
}
