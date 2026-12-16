import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

const BAD_UUID_ERROR = 'Bad entity ID';
const UUID_REGEXP =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

@Injectable()
export class UuidValidationPipe implements PipeTransform {
  public transform(value: string, { type }: ArgumentMetadata) {
    if (type !== 'param') {
      throw new Error('This pipe must used only with params!');
    }

    if (!UUID_REGEXP.test(value)) {
      throw new BadRequestException(BAD_UUID_ERROR);
    }

    return value;
  }
}
