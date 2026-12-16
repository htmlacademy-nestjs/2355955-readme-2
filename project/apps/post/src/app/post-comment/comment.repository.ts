import { Injectable } from '@nestjs/common';
import { Comment as PrismaComment, Prisma, PostStatus } from '@prisma/client';
import { Comment } from '@project/types';
import { BasePostgresRepository } from '@project/core-repository';
import { PrismaClientService } from '@project/post-models';
import { CommentEntity } from './comment.entity';

export type CommentListQuery = {
  where: Prisma.CommentWhereInput;
  orderBy: Prisma.CommentOrderByWithRelationInput;
  skip: number;
  take: number;
};

function mapPrismaComment(document: PrismaComment): Comment {
  return {
    id: document.id,
    postId: document.postId,
    userId: document.userId,
    text: document.text,
    createdAt: document.createdAt,
  };
}

@Injectable()
export class CommentRepository extends BasePostgresRepository<
  CommentEntity,
  Comment
> {
  constructor(protected readonly prismaClient: PrismaClientService) {
    super(prismaClient, CommentEntity.fromObject);
  }

  public override async save(comment: CommentEntity): Promise<CommentEntity> {
    const record = await this.prismaClient.comment.create({
      data: {
        postId: comment.postId,
        userId: comment.userId,
        text: comment.text,
      },
    });

    return this.createEntityFromDocument(mapPrismaComment(record));
  }

  public override async findById(id: string): Promise<CommentEntity | null> {
    const document = await this.prismaClient.comment.findFirst({
      where: { id },
    });

    if (!document) {
      return null;
    }

    return this.createEntityFromDocument(mapPrismaComment(document));
  }

  public async find(
    query: CommentListQuery,
  ): Promise<{ entities: CommentEntity[]; totalItems: number }> {
    const [documents, totalItems] = await Promise.all([
      this.prismaClient.comment.findMany(query),
      this.prismaClient.comment.count({
        where: query.where,
      }),
    ]);

    return {
      entities: documents.map((document) =>
        this.createEntityFromDocument(mapPrismaComment(document)),
      ),
      totalItems,
    };
  }

  public override async update(
    id: string,
    comment: CommentEntity,
  ): Promise<CommentEntity> {
    const record = await this.prismaClient.comment.update({
      where: { id },
      data: {
        text: comment.text,
      },
    });

    return this.createEntityFromDocument(mapPrismaComment(record));
  }

  public override async deleteById(id: string): Promise<void> {
    await this.prismaClient.comment.delete({
      where: { id },
    });
  }

  public async postExists(postId: string): Promise<boolean> {
    const count = await this.prismaClient.post.count({
      where: { id: postId },
    });

    return count > 0;
  }

  public async publishedPostExists(postId: string): Promise<boolean> {
    const count = await this.prismaClient.post.count({
      where: { id: postId, status: PostStatus.published },
    });

    return count > 0;
  }
}
