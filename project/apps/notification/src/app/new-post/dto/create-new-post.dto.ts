import { PostType } from '@project/types';

export class CreateNewPostDto {
  public postId!: string;
  public type!: PostType;
  public title!: string;
  public publishedAt!: Date | string;
}
