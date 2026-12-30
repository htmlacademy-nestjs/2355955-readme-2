import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { getRabbitMQOptions } from '@project/helpers';
import {
  EmailSubscriberModel,
  EmailSubscriberSchema,
} from './email-subscriber.model';
import { EmailSubscriberService } from './email-subscriber.service';
import { EmailSubscriberRepository } from './email-subscriber.repository';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { EmailSubscriberController } from './email-subscriber.controller';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: EmailSubscriberModel.name, schema: EmailSubscriberSchema },
    ]),
    RabbitMQModule.forRootAsync(
      getRabbitMQOptions('application.rabbit', {
        name: 'email',
        handlers: (config, optionSpace) => ({
          emailSubscriber: {
            exchange: config.get<string>(`${optionSpace}.exchange`) ?? '',
            queue: config.get<string>(`${optionSpace}.queue`) ?? '',
          },
        }),
      }),
    ),
    MailModule,
  ],
  providers: [EmailSubscriberService, EmailSubscriberRepository],
  controllers: [EmailSubscriberController],
  exports: [EmailSubscriberRepository],
})
export class EmailSubscriberModule {}
