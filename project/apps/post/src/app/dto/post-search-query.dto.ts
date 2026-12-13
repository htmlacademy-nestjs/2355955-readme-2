import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class PostSearchQueryDto {
  @ApiProperty({
    description: 'Title search query. Individual words are enough to match.',
    example: 'NestJS Prisma',
  })
  @IsString()
  @IsNotEmpty()
  public title!: string;
}
