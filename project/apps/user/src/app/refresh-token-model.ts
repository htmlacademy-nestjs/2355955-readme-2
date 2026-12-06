import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { RefreshToken } from '@project/types';

@Schema({
  collection: 'refresh-tokens',
  timestamps: true,
})
export class RefreshTokenModel extends Document implements RefreshToken {
  @Prop({
    required: true,
    unique: true,
  })
  public tokenId!: string;

  @Prop({
    required: true,
  })
  public userId!: string;

  @Prop({
    required: true,
  })
  public expiresAt!: Date;
}

export const RefreshTokenSchema = SchemaFactory.createForClass(RefreshTokenModel);

RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
