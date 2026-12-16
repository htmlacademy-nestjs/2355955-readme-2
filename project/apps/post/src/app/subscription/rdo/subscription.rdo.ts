import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class SubscriptionRdo {
  @ApiProperty({
    description: 'The uniq subscription ID',
    example: '13',
  })
  @Expose()
  public id!: string;

  @ApiProperty({
    description: 'Subscriber user ID',
    example: '00000000-0000-0000-0000-000000000001',
  })
  @Expose()
  public subscriberId!: string;

  @ApiProperty({
    description: 'Author user ID',
    example: '00000000-0000-0000-0000-000000000002',
  })
  @Expose()
  public authorId!: string;

  @ApiProperty({
    description: 'Subscription creation date',
    example: '2026-07-19T10:00:00.000Z',
  })
  @Expose()
  public createdAt!: string;
}
