import 'multer';
import type { Express } from 'express';
import {
  Controller,
  FileTypeValidator,
  Get,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { StorageService } from './storage.service';
import { FILE_MAX_SIZE, FILE_TYPE_REGEXP } from './storage.constant';

@Controller('files')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Post('/upload')
  @UseInterceptors(FileInterceptor('file'))
  public async uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: FILE_MAX_SIZE + 1,
          }),
          new FileTypeValidator({
            fileType: FILE_TYPE_REGEXP,
            skipMagicNumbersValidation: true,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return this.storageService.saveFile(file);
  }

  @Get('/:id')
  public async show(@Param('id') id: string) {
    return this.storageService.getFile(id);
  }
}
