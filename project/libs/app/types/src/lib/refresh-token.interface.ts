export interface RefreshToken {
  id?: string;
  tokenId: string;
  userId: string;
  expiresAt: Date;
  createdAt?: Date;
}
