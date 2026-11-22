import { Module } from '@nestjs/common';
import { StorageController } from './storage.controller';
import {
  getDbConnectionString,
  StorageConfigModule,
} from '@project/core-storage-config';
import { StorageService } from './storage.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { FileModel, FileSchema } from './file.model';
import { FileRepository } from './file.repository';
const SERVE_ROOT = '/static';
@Module({
  imports: [
    StorageConfigModule,
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: getDbConnectionString(configService),
      }),
    }),
    MongooseModule.forFeature([
      {
        name: FileModel.name,
        schema: FileSchema,
      },
    ]),
    ServeStaticModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const rootPath = configService.get<string>(
          'application.uploadDirectory',
        );
        return [
          {
            rootPath,
            serveRoot: SERVE_ROOT,
            serveStaticOptions: {
              fallthrough: true,
              etag: true,
            },
          },
        ];
      },
    }),
  ],
  controllers: [StorageController],
  providers: [StorageService, FileRepository],
})
export class AppModule {}
