import {
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  ApplicationServiceURL,
  DIGEST_HTTP_CLIENT_TIMEOUT,
} from './app.config';
import { AxiosExceptionFilter } from './filters/axios-exception.filter';
import { CheckAuthGuard } from './guards/check-auth.guard';
import { DigestRdo } from './rdo/digest.rdo';

@ApiTags('digest')
@Controller('digest')
@UseFilters(AxiosExceptionFilter)
export class DigestController {
  constructor(private readonly httpService: HttpService) {}

  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Send new posts digest',
    description:
      'Starts the email digest of unsent newsletter posts for all subscribers.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Digest run finished.',
    type: DigestRdo,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Access token is missing or invalid.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Digest is already running.',
  })
  @UseGuards(CheckAuthGuard)
  @Post()
  @HttpCode(HttpStatus.OK)
  public async send() {
    const { data } = await this.httpService.axiosRef.post(
      ApplicationServiceURL.NotifyDigest,
      {},
      {
        timeout: DIGEST_HTTP_CLIENT_TIMEOUT,
      },
    );
    return data;
  }
}
