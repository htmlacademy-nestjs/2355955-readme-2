import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { getRabbitMQOptions } from '@project/helpers';

import {
  NewsletterPostModel,
  NewsletterPostSchema,
} from './newsletter-post.model';
import { NewPostController } from './new-post.controller';
import { NewPostService } from './new-post.service';
import { NewsletterPostRepository } from './newsletter-post.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: NewsletterPostModel.name, schema: NewsletterPostSchema },
    ]),
    RabbitMQModule.forRootAsync(
      getRabbitMQOptions('application.rabbit', {
        name: 'posts',
        handlers: (config, optionSpace) => ({
          newPost: {
            exchange: config.get<string>(`${optionSpace}.exchange`) ?? '',
            queue: config.get<string>(`${optionSpace}.postQueue`) ?? '',
          },
        }),
      }),
    ),
  ],
  providers: [NewPostService, NewsletterPostRepository],
  controllers: [NewPostController],
  exports: [NewsletterPostRepository],
})
export class NewPostModule {}
