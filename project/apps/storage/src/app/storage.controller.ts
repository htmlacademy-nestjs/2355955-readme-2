import 'multer';
import type { Express } from 'express';
import {
  Controller,
  FileTypeValidator,
  Get,
  HttpStatus,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiResponse, ApiTags } from '@nestjs/swagger';

import { StorageService } from './storage.service';
import { FILE_MAX_SIZE, FILE_TYPE_REGEXP } from './storage.constant';
import { FileUploadDto } from './dto/file-upload.dto';
import { FileRdo } from './rdo/file.rdo';

@ApiTags('files')
@Controller('files')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Image file (jpeg or png, up to 1MB)',
    type: FileUploadDto,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The file has been successfully uploaded.',
    type: FileRdo,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'File is missing, too large, or has an unsupported type.',
  })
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

  @ApiResponse({
    status: HttpStatus.OK,
    description: 'File found',
    type: FileRdo,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'File not found',
  })
  @Get('/:id')
  public async show(@Param('id') id: string) {
    return this.storageService.getFile(id);
  }
}
