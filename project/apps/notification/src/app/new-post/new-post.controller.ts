import { Controller } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';

import { RabbitRouting } from '@project/types';
import { CreateNewPostDto } from './dto/create-new-post.dto';
import { NewPostService } from './new-post.service';

@Controller()
export class NewPostController {
  constructor(private readonly newPostService: NewPostService) {}

  @RabbitSubscribe({
    connection: 'posts',
    name: 'newPost',
    routingKey: RabbitRouting.NewPost,
  })
  public async create(post: CreateNewPostDto) {
    await this.newPostService.addPost(post);
  }
}
