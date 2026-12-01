import 'multer';
import type { Express } from 'express';
import {
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { StorageService } from './storage.service';

@Controller('files')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Post('/upload')
  @UseInterceptors(FileInterceptor('file'))
  public async uploadFile(@UploadedFile() file: Express.Multer.File) {
    return this.storageService.saveFile(file);
  }

  @Get('/:id')
  public async show(@Param('id') id: string) {
    return this.storageService.getFile(id);
  }
}
