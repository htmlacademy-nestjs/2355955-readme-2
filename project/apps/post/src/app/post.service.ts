import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { fillDto } from '@project/helpers';
import {
  PaginationResult,
  PostSortBy,
  PostStatus,
  PostType,
  SortDirection,
} from '@project/types';
import { PostRepository } from './post.repository';
import { SubscriptionService } from './subscription/subscription.service';
import { CreatePostDto } from './dto/create-post.dto';
import { PostQueryDto } from './dto/post-query.dto';
import { PostSearchQueryDto } from './dto/post-search-query.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostListQuery } from './post.filter';
import { PostEntity } from './entity/post-entity.type';
import { VideoPostEntity } from './entity/video-post.entity';
import { TextPostEntity } from './entity/text-post.entity';
import { QuotePostEntity } from './entity/quote-post.entity';
import { PhotoPostEntity } from './entity/photo-post.entity';
import { LinkPostEntity } from './entity/link-post.entity';
import { VideoPostRdo } from './rdo/video-post.rdo';
import { TextPostRdo } from './rdo/text-post.rdo';
import { QuotePostRdo } from './rdo/quote-post.rdo';
import { PhotoPostRdo } from './rdo/photo-post.rdo';
import { LinkPostRdo } from './rdo/link-post.rdo';
import {
  CANNOT_REPOST_OWN_POST,
  POST_ALREADY_REPOSTED,
  POST_NOT_FOUND,
  SEARCH_POSTS_LIMIT,
  STUB_REPOSTER_USER_ID,
  STUB_USER_ID,
} from './post.constant';
import { normalizeTags } from './normalize-tags';
import dayjs from 'dayjs';

@Injectable()
export class PostService {
  constructor(
    private readonly postRepository: PostRepository,
    private readonly subscriptionService: SubscriptionService,
  ) {}

  public async create(dto: CreatePostDto): Promise<PostEntity> {
    const entity = this.createEntity(dto);
    return this.postRepository.save(entity);
  }

  public async getPost(id: string): Promise<PostEntity> {
    const post = await this.postRepository.findById(id);

    if (!post) {
      throw new NotFoundException(POST_NOT_FOUND);
    }

    return post;
  }

  public async countPublishedByUserId(userId: string): Promise<number> {
    return this.postRepository.countPublishedByUserId(userId);
  }

  public async getPosts(
    query: PostQueryDto,
  ): Promise<PaginationResult<PostEntity>> {
    return this.getPaginatedPosts(this.createListQuery(query), query);
  }

  public async getFeed(
    query: PostQueryDto,
    // Пока заглушка; позже id из JWT после сборки с user-сервисом
    userId: string = STUB_USER_ID,
  ): Promise<PaginationResult<PostEntity>> {
    const subscriberId = userId || STUB_USER_ID;
    const authorIds =
      await this.subscriptionService.findAuthorIdsBySubscriberId(subscriberId);
    const feedUserIds = [...new Set([subscriberId, ...authorIds])];

    return this.getPaginatedPosts(
      this.createListQuery(query, feedUserIds),
      query,
    );
  }

  public async getDrafts(
    query: PostQueryDto,
    // Пока заглушка; позже id из JWT после сборки с user-сервисом
    userId: string = STUB_USER_ID,
  ): Promise<PaginationResult<PostEntity>> {
    return this.getPaginatedPosts(
      this.createListQuery(query, [userId || STUB_USER_ID], PostStatus.Draft),
      query,
    );
  }

  public async search(query: PostSearchQueryDto): Promise<PostEntity[]> {
    const words = query.title.trim().split(/\s+/).filter(Boolean);

    const { entities } = await this.postRepository.find({
      where: {
        status: PostStatus.Published,
        AND: words.map((word) => ({
          title: {
            contains: word,
            mode: Prisma.QueryMode.insensitive,
          },
        })),
      },
      skip: 0,
      take: SEARCH_POSTS_LIMIT,
      orderBy: { publishedAt: 'desc' },
    });

    return entities;
  }

  public async updatePost(id: string, dto: UpdatePostDto): Promise<PostEntity> {
    const post = await this.getPost(id);
    Object.assign(post, {
      ...dto,
      ...(dto.tags ? { tags: normalizeTags(dto.tags) } : {}),
    });
    return this.postRepository.update(id, post);
  }

  public async deletePost(id: string): Promise<void> {
    await this.getPost(id);
    await this.postRepository.deleteById(id);
  }

  public async repost(
    postId: string,
    userId: string = STUB_REPOSTER_USER_ID,
  ): Promise<PostEntity> {
    const original = await this.getPost(postId);

    if (original.userId === userId) {
      throw new BadRequestException(CANNOT_REPOST_OWN_POST);
    }

    const existingRepost = await this.postRepository.findRepostByUser(
      userId,
      postId,
    );

    if (existingRepost) {
      throw new ConflictException(POST_ALREADY_REPOSTED);
    }

    const entity = this.createRepostEntity(original, userId);
    return this.postRepository.save(entity);
  }

  public toRdo(post: PostEntity) {
    const pojo = post.toPOJO();

    switch (post.type) {
      case PostType.Video:
        return fillDto(VideoPostRdo, pojo);
      case PostType.Text:
        return fillDto(TextPostRdo, pojo);
      case PostType.Quote:
        return fillDto(QuotePostRdo, pojo);
      case PostType.Photo:
        return fillDto(PhotoPostRdo, pojo);
      case PostType.Link:
        return fillDto(LinkPostRdo, pojo);
      default:
        throw new BadRequestException('Unknown post type');
    }
  }

  private async getPaginatedPosts(
    listQuery: PostListQuery,
    query: PostQueryDto,
  ): Promise<PaginationResult<PostEntity>> {
    const { entities, totalItems } = await this.postRepository.find(listQuery);

    return {
      entities,
      totalItems,
      currentPage: query.page,
      itemsPerPage: query.limit,
      totalPages: totalItems > 0 ? Math.ceil(totalItems / query.limit) : 0,
    };
  }

  private createListQuery(
    query: PostQueryDto,
    userIds?: string[],
    status: PostStatus = PostStatus.Published,
  ): PostListQuery {
    return {
      where: {
        status,
        ...(userIds
          ? { userId: { in: userIds } }
          : query.userId
            ? { userId: query.userId }
            : {}),
        ...(query.type ? { type: query.type } : {}),
        ...(query.tags?.length ? { tags: { hasSome: query.tags } } : {}),
      },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
      orderBy: this.getOrderBy(query.sortBy, query.sortDirection),
    };
  }

  private getOrderBy(
    sortBy: PostSortBy,
    sortDirection: SortDirection,
  ): Prisma.PostOrderByWithRelationInput {
    switch (sortBy) {
      case PostSortBy.Likes:
        return { likes: { _count: sortDirection } };
      case PostSortBy.Comments:
        return { comments: { _count: sortDirection } };
      case PostSortBy.PublishedAt:
      default:
        return { publishedAt: sortDirection };
    }
  }

  private createEntity(dto: CreatePostDto): PostEntity {
    const now = dayjs().toDate();
    const base = {
      userId: dto.userId ?? STUB_USER_ID,
      status: PostStatus.Published,
      tags: normalizeTags(dto.tags),
      createdAt: now,
      publishedAt: now,
      isRepost: false,
    };

    switch (dto.type) {
      case PostType.Video:
        return new VideoPostEntity({
          ...base,
          title: dto.title!,
          videoUrl: dto.videoUrl!,
        });
      case PostType.Text:
        return new TextPostEntity({
          ...base,
          title: dto.title!,
          announcement: dto.announcement!,
          text: dto.text!,
        });
      case PostType.Quote:
        return new QuotePostEntity({
          ...base,
          quote: dto.quote!,
          author: dto.author!,
        });
      case PostType.Photo:
        return new PhotoPostEntity({
          ...base,
          photoPath: dto.photoPath!,
        });
      case PostType.Link:
        return new LinkPostEntity({
          ...base,
          link: dto.link!,
          description: dto.description,
        });
      default:
        throw new BadRequestException('Unknown post type');
    }
  }

  private createRepostEntity(
    original: PostEntity,
    userId: string,
  ): PostEntity {
    const now = dayjs().toDate();
    const base = {
      userId,
      status: PostStatus.Published,
      tags: original.tags,
      createdAt: now,
      publishedAt: now,
      isRepost: true,
      originalPostId: original.id,
      originalPostUserId: original.userId,
    };

    switch (original.type) {
      case PostType.Video:
        return new VideoPostEntity({
          ...base,
          title: original.title,
          videoUrl: original.videoUrl,
        });
      case PostType.Text:
        return new TextPostEntity({
          ...base,
          title: original.title,
          announcement: original.announcement,
          text: original.text,
        });
      case PostType.Quote:
        return new QuotePostEntity({
          ...base,
          quote: original.quote,
          author: original.author,
        });
      case PostType.Photo:
        return new PhotoPostEntity({
          ...base,
          photoPath: original.photoPath,
        });
      case PostType.Link:
        return new LinkPostEntity({
          ...base,
          link: original.link,
          description: original.description,
        });
      default:
        throw new BadRequestException('Unknown post type');
    }
  }
}
