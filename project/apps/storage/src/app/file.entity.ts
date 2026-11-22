import { Entity } from '@project/core-repository';
import { StoredFile } from './file.interface';

export class FileEntity implements StoredFile, Entity<string> {
  public id?: string;
  public originalName: string;
  public hashName: string;
  public subDirectory: string;
  public mimetype: string;
  public size: number;
  public path: string;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(file: StoredFile) {
    this.id = file.id;
    this.originalName = file.originalName;
    this.hashName = file.hashName;
    this.subDirectory = file.subDirectory;
    this.mimetype = file.mimetype;
    this.size = file.size;
    this.path = file.path;
    this.createdAt = file.createdAt;
    this.updatedAt = file.updatedAt;
  }

  public toPOJO() {
    return {
      id: this.id,
      originalName: this.originalName,
      hashName: this.hashName,
      subDirectory: this.subDirectory,
      mimetype: this.mimetype,
      size: this.size,
      path: this.path,
    };
  }

  static fromObject(data: StoredFile): FileEntity {
    return new FileEntity(data);
  }
}
