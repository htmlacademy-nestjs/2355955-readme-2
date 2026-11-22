export interface StoredFile {
  id?: string;
  originalName: string;
  hashName: string;
  subDirectory: string;
  mimetype: string;
  size: number;
  path: string;
  createdAt?: Date;
  updatedAt?: Date;
}
