import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ApplicationServiceURL } from './app.config';
import { AXIOS_QUERY_PARAMS } from './http-query';
import { AuthorRdo } from './rdo/author.rdo';

type PostWithUserId = {
  userId: string;
};

type PaginatedPosts<T extends PostWithUserId> = {
  entities: T[];
  totalPages: number;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
};

type UserStats = {
  postsCount: number;
  subscribersCount: number;
};

@Injectable()
export class AggregationService {
  constructor(private readonly httpService: HttpService) {}

  public async enrichPost<T extends PostWithUserId>(post: T) {
    const [enrichedPost] = await this.enrichPosts([post]);
    return enrichedPost;
  }

  public async enrichPosts<T extends PostWithUserId>(posts: T[]) {
    const userIds = [
      ...new Set(posts.map((post) => post.userId).filter(Boolean)),
    ];
    const users = await this.getUsersByIds(userIds);
    const usersById = new Map(users.map((user) => [user.id, user]));

    return posts.map((post) => ({
      ...post,
      user: usersById.get(post.userId) ?? null,
    }));
  }

  public async enrichPaginatedPosts<T extends PostWithUserId>(
    page: PaginatedPosts<T>,
  ) {
    return {
      ...page,
      entities: await this.enrichPosts(page.entities ?? []),
    };
  }

  public async getUserProfile(id: string, authorization?: string) {
    const [{ data: user }, { data: stats }] = await Promise.all([
      this.httpService.axiosRef.get(`${ApplicationServiceURL.Users}/${id}`, {
        headers: authorization ? { Authorization: authorization } : undefined,
      }),
      this.httpService.axiosRef.get<UserStats>(
        `${ApplicationServiceURL.PostUsers}/${id}/stats`,
      ),
    ]);

    return {
      ...user,
      postsCount: stats.postsCount,
      subscribersCount: stats.subscribersCount,
    };
  }

  private async getUsersByIds(ids: string[]): Promise<AuthorRdo[]> {
    if (!ids.length) {
      return [];
    }

    const { data } = await this.httpService.axiosRef.get<AuthorRdo[]>(
      `${ApplicationServiceURL.Users}/list`,
      {
        params: { ids },
        ...AXIOS_QUERY_PARAMS,
      },
    );

    return data;
  }
}
