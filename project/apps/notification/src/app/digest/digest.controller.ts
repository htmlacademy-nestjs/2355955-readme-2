import { Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';

import { DigestService } from './digest.service';

@Controller('digest')
export class DigestController {
  constructor(private readonly digestService: DigestService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  public async send() {
    return this.digestService.sendDigest();
  }
}
