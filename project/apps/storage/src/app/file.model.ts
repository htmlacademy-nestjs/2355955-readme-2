import { Document } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { StoredFile } from './file.interface';

@Schema({
  collection: 'files',
  timestamps: true,
})
export class FileModel extends Document implements StoredFile {
  @Prop({
    required: true,
  })
  public originalName!: string;

  @Prop({
    required: true,
  })
  public hashName!: string;

  @Prop({
    required: true,
  })
  public subDirectory!: string;

  @Prop({
    required: true,
  })
  public mimetype!: string;

  @Prop({
    required: true,
  })
  public size!: number;

  @Prop({
    required: true,
  })
  public path!: string;

  public createdAt!: Date;
  public updatedAt!: Date;
}

export const FileSchema = SchemaFactory.createForClass(FileModel);
