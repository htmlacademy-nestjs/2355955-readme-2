import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import mongoConfig from './mongo.config';
import storageConfig from './storage-config';
const ENV_FILE_PATH = 'libs/app/core/storage-config/.env';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [storageConfig, mongoConfig],
      envFilePath: ENV_FILE_PATH,
    }),
  ],
})
export class StorageConfigModule {}
