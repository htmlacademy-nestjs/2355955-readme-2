import { Injectable } from '@nestjs/common';

import { CreateNewPostDto } from './dto/create-new-post.dto';
import { NewsletterPostEntity } from './newsletter-post.entity';
import { NewsletterPostRepository } from './newsletter-post.repository';

@Injectable()
export class NewPostService {
  constructor(
    private readonly newsletterPostRepository: NewsletterPostRepository,
  ) {}

  public async addPost(dto: CreateNewPostDto) {
    const existsPost = await this.newsletterPostRepository.findByPostId(
      dto.postId,
    );

    if (existsPost) {
      return existsPost;
    }

    return this.newsletterPostRepository.save(
      new NewsletterPostEntity().populate({
        postId: dto.postId,
        type: dto.type,
        title: dto.title,
        publishedAt: new Date(dto.publishedAt),
        isSent: false,
      }),
    );
  }
}
