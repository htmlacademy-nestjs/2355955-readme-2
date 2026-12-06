import { Prisma } from '@prisma/client';

export type PostListQuery = {
  where: Prisma.PostWhereInput;
  orderBy: Prisma.PostOrderByWithRelationInput;
  skip: number;
  take: number;
};
