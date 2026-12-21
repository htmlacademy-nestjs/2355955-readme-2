import { Inject, Injectable } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import type { ConfigType } from '@nestjs/config';
import { NewPostNotification, RabbitRouting } from '@project/types';

import rabbitConfig from '../config/rabbit.config';

@Injectable()
export class NotifyService {
  constructor(
    private readonly rabbitClient: AmqpConnection,
    @Inject(rabbitConfig.KEY)
    private readonly rabbitOptions: ConfigType<typeof rabbitConfig>,
  ) {}

  public async notifyNewPost(dto: NewPostNotification) {
    return this.rabbitClient.publish(
      this.rabbitOptions.exchange,
      RabbitRouting.NewPost,
      { ...dto },
    );
  }
}
