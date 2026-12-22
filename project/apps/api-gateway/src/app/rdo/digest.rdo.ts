import { ApiProperty } from '@nestjs/swagger';

export class DigestRdo {
  @ApiProperty({
    description: 'Whether the digest was sent to all subscribers',
    example: true,
  })
  public sent!: boolean;

  @ApiProperty({
    description: 'Number of unsent posts included in the digest',
    example: 3,
  })
  public posts!: number;

  @ApiProperty({
    description: 'Number of email subscribers',
    example: 12,
  })
  public subscribers!: number;
}
