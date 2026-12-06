import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class FileRdo {
  @ApiProperty({
    description: 'File ID',
    example: '65f1c0a1b2c3d4e5f6071829',
  })
  @Expose()
  public id!: string;

  @ApiProperty({
    description: 'Original file name',
    example: 'avatar.png',
  })
  @Expose()
  public originalName!: string;

  @ApiProperty({
    description: 'Stored file name',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6.png',
  })
  @Expose()
  public hashName!: string;

  @ApiProperty({
    description: 'Upload subdirectory',
    example: '2026/12',
  })
  @Expose()
  public subDirectory!: string;

  @ApiProperty({
    description: 'MIME type',
    example: 'image/png',
  })
  @Expose()
  public mimetype!: string;

  @ApiProperty({
    description: 'File size in bytes',
    example: 24576,
  })
  @Expose()
  public size!: number;

  @ApiProperty({
    description: 'Path on disk',
    example: '/uploads/2026/12/3fa85f64-5717-4562-b3fc-2c963f66afa6.png',
  })
  @Expose()
  public path!: string;
}
