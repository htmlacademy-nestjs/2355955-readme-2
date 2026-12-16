import 'multer';
import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { ensureDir } from 'fs-extra';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import dayjs from 'dayjs';
import { StorageConfig } from '@project/core-storage-config';
import { randomUUID } from 'node:crypto';
import { extension } from 'mime-types';
import { fillDto } from '@project/helpers';
import { FileRepository } from './file.repository';
import { FileEntity } from './file.entity';
import { FileRdo } from './rdo/file.rdo';
@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);

  constructor(
    @Inject(StorageConfig.KEY)
    private readonly config: ConfigType<typeof StorageConfig>,
    private readonly fileRepository: FileRepository,
  ) {}

  private getSubDirectory(): string {
    return dayjs().format('YYYY/MM');
  }

  private getUploadDirectoryPath(subDirectory: string): string {
    const [year, month] = subDirectory.split('/');
    return join(this.config.uploadDirectory, year, month);
  }

  private getDestinationFilePath(
    subDirectory: string,
    filename: string,
  ): string {
    return join(this.getUploadDirectoryPath(subDirectory), filename);
  }

  private createEntity(
    file: Express.Multer.File,
    hashName: string,
    subDirectory: string,
    path: string,
  ): FileEntity {
    return new FileEntity({
      originalName: file.originalname,
      hashName,
      subDirectory,
      mimetype: file.mimetype,
      size: file.size,
      path,
    });
  }

  public async saveFile(file: Express.Multer.File): Promise<FileEntity> {
    try {
      const subDirectory = this.getSubDirectory();
      const uploadDirectoryPath = this.getUploadDirectoryPath(subDirectory);
      const filename = randomUUID();
      const fileExtension = extension(file.mimetype);
      const hashName = `${filename}.${fileExtension}`;
      const destinationFile = this.getDestinationFilePath(
        subDirectory,
        hashName,
      );

      await ensureDir(uploadDirectoryPath);
      await writeFile(destinationFile, file.buffer);

      const fileEntity = this.createEntity(
        file,
        hashName,
        subDirectory,
        destinationFile,
      );

      return this.fileRepository.save(fileEntity);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Error while saving file: ${message}`);
      throw new Error(`Can't save file`);
    }
  }

  public async getFile(id: string): Promise<FileRdo> {
    try {
      const existFile = await this.fileRepository.findById(id);
      if (!existFile) {
        throw new NotFoundException(`File with id ${id} not found`);
      }
      return fillDto(FileRdo, existFile.toPOJO());
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Error while getting file: ${message}`);

      if (error instanceof Error && error.name === 'CastError') {
        throw new NotFoundException(`File with id ${id} not found`);
      }

      throw new Error(`Can't get file`);
    }
  }
}
