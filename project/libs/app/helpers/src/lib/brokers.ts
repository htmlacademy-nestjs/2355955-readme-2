import { ConfigService } from '@nestjs/config';
import { getRabbitMQConnectionString } from './common';

type RabbitMQHandlerConfig = {
  exchange?: string;
  routingKey?: string | string[];
  queue?: string;
};

type RabbitMQOptionsExtras = {
  name?: string;
  handlers?: (
    config: ConfigService,
    optionSpace: string,
  ) => Record<string, RabbitMQHandlerConfig>;
};

export function getRabbitMQOptions(
  optionSpace: string,
  extras: RabbitMQOptionsExtras = {},
) {
  return {
    useFactory: async (config: ConfigService) => ({
      ...(extras.name ? { name: extras.name } : {}),
      exchanges: [
        {
          name: config.get<string>(`${optionSpace}.exchange`) ?? '',
          type: 'direct',
        },
      ],
      uri: getRabbitMQConnectionString({
        host: config.get<string>(`${optionSpace}.host`) ?? '',
        password: config.get<string>(`${optionSpace}.password`) ?? '',
        user: config.get<string>(`${optionSpace}.user`) ?? '',
        port: config.get<string>(`${optionSpace}.port`) ?? '',
      }),
      ...(extras.handlers
        ? { handlers: extras.handlers(config, optionSpace) }
        : {}),
      connectionInitOptions: { wait: true },
      enableControllerDiscovery: true,
    }),
    inject: [ConfigService],
  };
}
