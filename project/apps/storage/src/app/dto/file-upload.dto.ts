import { ApiProperty } from '@nestjs/swagger';

export class FileUploadDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Image file. Allowed types: jpeg, png. Max size: 1MB',
  })
  public file!: unknown;
}
